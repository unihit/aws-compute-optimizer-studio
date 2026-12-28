"""
Multi-Format Consulting-Grade Report Generator for AWS Compute Optimizer Studio.
Generates:
1. Multi-Sheet Styled Excel (.xlsx) via openpyxl (KPI cards, SUM formulas, freeze panes, AutoFilter, color-coded findings)
2. Executive & Engineering Word Report (.docx) via python-docx (cover page, XML cell shading/borders, running header/footer, landscape detail section)
3. Printable Executive HTML/PDF Report (.html) (gradient banner, inline SVG bar chart, 3-phase roadmap, Top 5 Quick Wins, print pagination)
"""

import html
import io
import math
from datetime import datetime
from typing import Dict, Any, List

import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

from docx import Document
from docx.shared import Inches, Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.enum.section import WD_ORIENT, WD_SECTION
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls


CAT_LABEL_MAP = {
    "EC2": "EC2 인스턴스",
    "EBS": "EBS 볼륨",
    "RDS": "RDS / Aurora",
    "ECS": "ECS (Fargate)",
    "Lambda": "Lambda 함수",
    "Idle": "유휴 리소스",
    "ExtendedSupport": "Extended Support",
    "Network": "네트워크 (EIP/ALB/NAT)",
    "StorageLifecycle": "스토리지·로그 수명주기",
}


def _esc(val: Any) -> str:
    return html.escape("" if val is None else str(val), quote=True)


def _norm_finding(raw: Any) -> str:
    return str(raw or "").strip().upper().replace("_", "").replace("-", "")


def _is_opt_same(item: Dict[str, Any]) -> bool:
    f_norm = _norm_finding(item.get("finding"))
    return f_norm == "OPTIMIZED" or (
        item.get("currentConfig") == item.get("recommendedConfig")
        and float(item.get("monthlySavingsUsd", 0.0) or 0.0) <= 0
        and f_norm != "UNDERPROVISIONED"
    )


def _finding_colors(finding: Any, category: str = "") -> Dict[str, str]:
    f_norm = _norm_finding(finding)
    if f_norm == "UNDERPROVISIONED":
        return {"bg": "FFF1F2", "fg": "BE123C", "bd": "FECDD3", "label": "Underprovisioned"}
    if f_norm == "OVERPROVISIONED":
        return {"bg": "EFF6FF", "fg": "1D4ED8", "bd": "BFDBFE", "label": "Overprovisioned"}
    if f_norm == "NOTOPTIMIZED":
        return {"bg": "FEF3C7", "fg": "92400E", "bd": "FCD34D", "label": "NotOptimized"}
    if f_norm == "EXTENDEDSUPPORT":
        return {"bg": "F5F3FF", "fg": "6D28D9", "bd": "DDD6FE", "label": "Extended Support"}
    if category == "Idle" or f_norm in ("IDLE", "UNATTACHED"):
        return {"bg": "FFF7ED", "fg": "C2410C", "bd": "FED7AA", "label": f"{finding} (유휴)"}
    if f_norm == "OPTIMIZED":
        return {"bg": "ECFDF5", "fg": "047857", "bd": "A7F3D0", "label": "Optimized (적정)"}
    return {"bg": "F1F5F9", "fg": "334155", "bd": "CBD5E1", "label": str(finding or "-")}


# ─────────────────────────────────────────────────────────────
# 1. EXCEL (.xlsx) REPORT
# ─────────────────────────────────────────────────────────────
def generate_excel_report(data: Dict[str, Any], krw_rate: float = 1384.5) -> bytes:
    wb = openpyxl.Workbook()
    FONT = "Malgun Gothic"
    C = {
        "navy": "0F172A", "slate": "1E293B", "blue": "1D4ED8", "blueSoft": "EFF6FF",
        "orange": "EA580C", "orangeSoft": "FFF7ED", "emerald": "047857", "emeraldSoft": "ECFDF5",
        "rose": "BE123C", "roseSoft": "FFF1F2", "zebra": "F8FAFC", "border": "CBD5E1",
        "muted": "475569", "white": "FFFFFF", "black": "0F172A",
    }

    thin = Side(border_style="thin", color=C["border"])
    border = Border(left=thin, right=thin, top=thin, bottom=thin)

    meta = data.get("metadata", {})
    kpis = data.get("kpis", {})
    items = data.get("items", [])
    by_cat = data.get("byCategory", {})
    ce = data.get("costExplorer", {})
    fx_info = data.get("exchangeRateInfo", {})
    fx_source = fx_info.get("source", "AWS Invoice / 기준환율")

    monthly_usd = float(kpis.get("totalMonthlySavingsUsd", 0.0) or 0.0)
    annual_usd = float(kpis.get("totalAnnualSavingsUsd", 0.0) or 0.0)
    quick_usd = float(kpis.get("quickWinMonthlySavingsUsd", 0.0) or 0.0)

    # Sheet 1: Executive Summary
    ws = wb.active
    ws.title = "1. 경영진 요약"
    ws.views.sheetView[0].showGridLines = False
    ws.page_setup.orientation = ws.ORIENTATION_LANDSCAPE
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0

    for idx, w in enumerate([28, 20, 16, 20, 20, 22], start=1):
        ws.column_dimensions[get_column_letter(idx)].width = w

    ws.merge_cells("A1:F1")
    t = ws["A1"]
    t.value = "AWS Compute Optimizer 비용 최적화 진단 리포트"
    t.font = Font(name=FONT, size=18, bold=True, color=C["white"])
    t.fill = PatternFill("solid", fgColor=C["navy"])
    t.alignment = Alignment(vertical="center", horizontal="left", indent=1)
    ws.row_dimensions[1].height = 42

    ws.merge_cells("A2:F2")
    sub = ws["A2"]
    sub.value = (
        f"계정: {meta.get('accountId', '-')} ({meta.get('accountAlias', '-')})   |   "
        f"리전: {meta.get('region', '-')}   |   CO 상태: {meta.get('computeOptimizerStatus', 'Active')}   |   "
        f"기준일: {str(meta.get('collectedAt', ''))[:10]}   |   "
        f"환율: 1 USD = {krw_rate:,.2f}원 ({fx_source})"
    )
    sub.font = Font(name=FONT, size=9.5, color="E2E8F0")
    sub.fill = PatternFill("solid", fgColor=C["slate"])
    sub.alignment = Alignment(vertical="center", horizontal="left", indent=1)
    ws.row_dimensions[2].height = 24
    ws.row_dimensions[3].height = 10

    # KPI Cards (rows 4-6)
    perf_cnt = int(kpis.get("performanceRiskCount", 0) or 0)
    kpi_cards = [
        ("A", "B", "예상 월간 총 절감액 (USD / KRW)", f"${monthly_usd:,.2f} /월", f"약 ₩{monthly_usd * krw_rate:,.0f} /월", C["orangeSoft"], C["orange"]),
        ("C", "C", "예상 연간 절감액", f"${annual_usd:,.0f}", f"약 ₩{annual_usd * krw_rate:,.0f}", C["blueSoft"], C["blue"]),
        ("D", "D", "Quick Win (즉시 조치)", f"${quick_usd:,.0f} /월", f"연 ₩{quick_usd * 12 * krw_rate:,.0f}", C["emeraldSoft"], C["emerald"]),
        ("E", "F", "최적화 대상 / 성능 위험", f"{kpis.get('optimizableResourcesCount', 0)}건 / 전체 {kpis.get('totalResourcesAnalyzed', 0)}건", f"성능 병목(Underprovisioned): {perf_cnt}건", C["roseSoft"] if perf_cnt > 0 else C["zebra"], C["rose"] if perf_cnt > 0 else C["navy"]),
    ]
    ws.row_dimensions[4].height = 20
    ws.row_dimensions[5].height = 28
    ws.row_dimensions[6].height = 20
    for c1, c2, lbl, main_v, sub_v, bg, fg in kpi_cards:
        if c1 != c2:
            ws.merge_cells(f"{c1}4:{c2}4")
            ws.merge_cells(f"{c1}5:{c2}5")
            ws.merge_cells(f"{c1}6:{c2}6")
        fill = PatternFill("solid", fgColor=bg)
        ws[f"{c1}4"].value = lbl
        ws[f"{c1}4"].font = Font(name=FONT, size=9, bold=True, color=C["muted"])
        ws[f"{c1}4"].alignment = Alignment(horizontal="center", vertical="bottom")
        ws[f"{c1}5"].value = main_v
        ws[f"{c1}5"].font = Font(name=FONT, size=14, bold=True, color=fg)
        ws[f"{c1}5"].alignment = Alignment(horizontal="center", vertical="center")
        ws[f"{c1}6"].value = sub_v
        ws[f"{c1}6"].font = Font(name=FONT, size=9, color=C["slate"])
        ws[f"{c1}6"].alignment = Alignment(horizontal="center", vertical="top")
        cols = [c1] if c1 == c2 else [c1, c2]
        top_med = Side(border_style="medium", color=fg)
        for col in cols:
            ws[f"{col}4"].fill = fill
            ws[f"{col}5"].fill = fill
            ws[f"{col}6"].fill = fill
            ws[f"{col}4"].border = Border(top=top_med, left=thin if col == c1 else None, right=thin if col == c2 else None)
            ws[f"{col}5"].border = Border(left=thin if col == c1 else None, right=thin if col == c2 else None)
            ws[f"{col}6"].border = Border(bottom=thin, left=thin if col == c1 else None, right=thin if col == c2 else None)

    ws.row_dimensions[7].height = 12
    ws.merge_cells("A8:F8")
    ws["A8"].value = "■ 핵심 FinOps 진단 지표 요약"
    ws["A8"].font = Font(name=FONT, size=11, bold=True, color=C["navy"])
    ws.row_dimensions[8].height = 24

    ws.merge_cells("E9:F9")
    for ci, h in enumerate(["진단 항목", "수치 / 현황", "월간 영향 (USD)", "연간 영향 (KRW)", "비고"], start=1):
        cell = ws.cell(row=9, column=ci, value=h)
        cell.font = Font(name=FONT, size=10, bold=True, color=C["white"])
        cell.fill = PatternFill("solid", fgColor=C["slate"])
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border
    ws.cell(row=9, column=6).border = border
    ws.row_dimensions[9].height = 24

    last_bill = float(ce.get("lastMonthTotalUsd", 0.0) or 0.0)
    bill_pct = ce.get("savingsVsBillPercentage")
    finops_rows = [
        ("Compute Optimizer 상태", meta.get("computeOptimizerStatus", "Active"), None, None, meta.get("computeOptimizerNote") or "최근 14일 CloudWatch 지표 분석 기준"),
        ("최근 30일 총 청구액 (CE)", f"${last_bill:,.2f}" if last_bill > 0 else "미연동", last_bill if last_bill > 0 else None, round(last_bill * krw_rate) if last_bill > 0 else None, f"청구액 대비 약 {bill_pct}% 절감 가능" if bill_pct else "Cost Explorer 기준"),
        ("EKS / RDS Extended Support", f"{kpis.get('extendedSupportCount', 0)}건", float(kpis.get("extendedSupportMonthlyUsd", 0.0) or 0.0), round(float(kpis.get("extendedSupportMonthlyUsd", 0.0) or 0.0) * 12 * krw_rate), "표준 지원 종료 버전 추가 과금 (업그레이드 시 제거)"),
        ("네트워크 (EIP/ALB/NAT)", f"EIP {kpis.get('unattachedEipCount', 0)}/{kpis.get('totalEipCount', 0)} · ALB {kpis.get('idleOrNoTargetAlbCount', 0)}/{kpis.get('totalAlbCount', 0)} · NAT {kpis.get('idleOrRedundantNatGwCount', 0)}/{kpis.get('totalNatGwCount', 0)}", None, None, "미사용 IPv4, 유휴 ALB, NAT GW & S3 Endpoint 점검"),
        ("스토리지·로그 수명주기", f"스냅샷 {kpis.get('agedSnapshotCount', 0)}개({kpis.get('agedSnapshotTotalGb', 0)}GB) · 로그 {kpis.get('neverExpireLogGroupCount', 0)}개 · S3 {kpis.get('s3NoLifecycleBucketCount', 0)}개", float(kpis.get("storageLifecycleMonthlyUsd", 0.0) or 0.0), round(float(kpis.get("storageLifecycleMonthlyUsd", 0.0) or 0.0) * 12 * krw_rate), "90일+ 백업 정리, CW Logs 보존주기, S3 Lifecycle"),
    ]
    for idx, vals in enumerate(finops_rows):
        rn = 10 + idx
        ws.merge_cells(f"E{rn}:F{rn}")
        ws.row_dimensions[rn].height = 22
        bg_fill = PatternFill("solid", fgColor=C["zebra"] if idx % 2 == 1 else C["white"])
        for ci, val in enumerate(vals, start=1):
            c = ws.cell(row=rn, column=ci, value="-" if val is None else val)
            c.font = Font(name=FONT, size=9.5, bold=(ci == 1), color=C["black"])
            c.fill = bg_fill
            c.border = border
            c.alignment = Alignment(vertical="center", horizontal="right" if ci in (3, 4) and isinstance(val, (int, float)) else "left", wrap_text=True)
            if ci == 3 and isinstance(val, (int, float)):
                c.number_format = '"$"#,##0.00'
            if ci == 4 and isinstance(val, (int, float)):
                c.number_format = '"₩"#,##0'
        ws.cell(row=rn, column=6).border = border

    # Category Summary Table with real Excel SUM formulas
    ws.row_dimensions[15].height = 12
    ws.merge_cells("A16:F16")
    ws["A16"].value = "■ 카테고리별 예상 절감액 요약 (수식 자동 합산)"
    ws["A16"].font = Font(name=FONT, size=11, bold=True, color=C["navy"])
    ws.row_dimensions[16].height = 24

    for ci, h in enumerate(["카테고리", "점검 수량", "절감 대상", "월간 절감 (USD)", "연간 절감 (KRW)", "절감 비중 (%)"], start=1):
        c = ws.cell(row=17, column=ci, value=h)
        c.font = Font(name=FONT, size=10, bold=True, color=C["white"])
        c.fill = PatternFill("solid", fgColor=C["navy"])
        c.alignment = Alignment(horizontal="center", vertical="center")
        c.border = border
    ws.row_dimensions[17].height = 24

    cat_entries = list(by_cat.items())
    start_r = 18
    end_r = max(start_r, start_r + len(cat_entries) - 1)
    tot_r = end_r + 1
    for idx, (cat_key, cat_obj) in enumerate(cat_entries):
        rn = start_r + idx
        m_val = float(cat_obj.get("monthlySavingsUsd", 0.0) or 0.0)
        a_val = float(cat_obj.get("annualSavingsUsd", 0.0) or 0.0)
        vals = [
            CAT_LABEL_MAP.get(cat_key, cat_key),
            int(cat_obj.get("count", 0) or 0),
            int(cat_obj.get("optimizableCount", 0) or 0),
            m_val,
            round(a_val * krw_rate),
            f"=IF($D${tot_r}=0,0,D{rn}/$D${tot_r})",
        ]
        ws.row_dimensions[rn].height = 22
        bg_fill = PatternFill("solid", fgColor=C["zebra"] if idx % 2 == 1 else C["white"])
        for ci, v in enumerate(vals, start=1):
            c = ws.cell(row=rn, column=ci, value=v)
            c.font = Font(name=FONT, size=9.5, bold=(ci == 1), color=C["black"])
            c.fill = bg_fill
            c.border = border
            c.alignment = Alignment(vertical="center", horizontal="left" if ci == 1 else ("center" if ci <= 3 else "right"))
            if ci in (2, 3):
                c.number_format = "#,##0"
            elif ci == 4:
                c.number_format = '"$"#,##0.00'
            elif ci == 5:
                c.number_format = '"₩"#,##0'
            elif ci == 6:
                c.number_format = "0.0%"

    if cat_entries:
        ws.row_dimensions[tot_r].height = 24
        tot_vals = [
            "합계 (Total)",
            f"=SUM(B{start_r}:B{end_r})",
            f"=SUM(C{start_r}:C{end_r})",
            f"=SUM(D{start_r}:D{end_r})",
            f"=SUM(E{start_r}:E{end_r})",
            f"=SUM(F{start_r}:F{end_r})",
        ]
        for ci, v in enumerate(tot_vals, start=1):
            c = ws.cell(row=tot_r, column=ci, value=v)
            c.font = Font(name=FONT, size=10, bold=True, color=C["emerald"])
            c.fill = PatternFill("solid", fgColor=C["emeraldSoft"])
            c.border = border
            c.alignment = Alignment(vertical="center", horizontal="left" if ci == 1 else ("center" if ci <= 3 else "right"))
            if ci in (2, 3):
                c.number_format = "#,##0"
            elif ci == 4:
                c.number_format = '"$"#,##0.00'
            elif ci == 5:
                c.number_format = '"₩"#,##0'
            elif ci == 6:
                c.number_format = "0.0%"

    # Detail sheet helper
    def _create_detail_sheet(title: str, filtered_items: List[Dict[str, Any]]):
        ds = wb.create_sheet(title=title)
        ds.freeze_panes = "A2"
        ds.page_setup.orientation = ds.ORIENTATION_LANDSCAPE
        ds.page_setup.paperSize = ds.PAPERSIZE_A4
        ds.sheet_properties.pageSetUpPr.fitToPage = True
        ds.page_setup.fitToWidth = 1
        ds.page_setup.fitToHeight = 0

        headers = [
            "카테고리", "리소스명", "리소스 ID", "리전", "환경", "담당팀",
            "진단 상태", "현재 스펙", "권고 스펙", "사용률 / 근거",
            "난이도", "월 절감 (USD)", "연 절감 (KRW)", "절감률", "실행 가이드 및 주의사항",
        ]
        widths = [15, 24, 24, 15, 13, 14, 16, 26, 28, 30, 11, 14, 16, 9, 48]
        for idx, (h, w) in enumerate(zip(headers, widths), start=1):
            c = ds.cell(row=1, column=idx, value=h)
            c.fill = PatternFill("solid", fgColor=C["navy"])
            c.font = Font(name=FONT, size=9.5, bold=True, color=C["white"])
            c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            c.border = border
            ds.column_dimensions[get_column_letter(idx)].width = w
        ds.row_dimensions[1].height = 28
        ds.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{max(1, len(filtered_items) + 1)}"

        for r_idx, item in enumerate(filtered_items, start=2):
            m_usd = float(item.get("monthlySavingsUsd", 0.0) or 0.0)
            a_usd = float(item.get("annualSavingsUsd", 0.0) or 0.0)
            if _is_opt_same(item):
                rec_str = "적정 유지 (변경 불필요)"
            else:
                rec_str = str(item.get("recommendedConfig") or "")
                if item.get("alternativeConfig"):
                    rec_str += f"\n(x86 대안: {item.get('alternativeConfig')})"
            guide_str = str(item.get("actionGuidance") or "")
            if item.get("compatibilityWarning"):
                guide_str += f"\n{item.get('compatibilityWarning')}"

            fc = _finding_colors(item.get("finding"), item.get("category", ""))
            zebra_fill = PatternFill("solid", fgColor=C["zebra"] if r_idx % 2 == 1 else C["white"])
            row_data = [
                item.get("category"), item.get("name"), item.get("id"),
                item.get("region") or meta.get("region") or "-",
                item.get("environment") or "-", item.get("owner") or "-",
                item.get("finding"), item.get("currentConfig"), rec_str,
                item.get("utilizationSummary"), item.get("migrationEffort"),
                m_usd, round(a_usd * krw_rate),
                float(item.get("savingsPercentage", 0.0) or 0.0) / 100.0,
                guide_str,
            ]
            for c_idx, val in enumerate(row_data, start=1):
                c = ds.cell(row=r_idx, column=c_idx, value=val)
                c.font = Font(name=FONT, size=9, color=C["black"])
                c.fill = zebra_fill
                c.border = border
                c.alignment = Alignment(
                    vertical="center",
                    horizontal="center" if c_idx in (4, 5, 7, 11) else ("right" if c_idx in (12, 13, 14) else "left"),
                    wrap_text=True,
                )
                if c_idx == 7:
                    c.fill = PatternFill("solid", fgColor=fc["bg"])
                    c.font = Font(name=FONT, size=9, bold=True, color=fc["fg"])
                elif c_idx == 12:
                    c.number_format = '"$"#,##0.00'
                    if m_usd > 0:
                        c.font = Font(name=FONT, size=9, bold=True, color=C["orange"])
                elif c_idx == 13:
                    c.number_format = '"₩"#,##0'
                    if m_usd > 0:
                        c.font = Font(name=FONT, size=9, bold=True, color=C["emerald"])
                elif c_idx == 14:
                    c.number_format = "0.0%"

            max_lines = max(
                1,
                math.ceil(len(guide_str) / 46) if guide_str else 1,
                math.ceil(len(rec_str) / 26) if rec_str else 1,
                guide_str.count("\n") + 1,
            )
            ds.row_dimensions[r_idx].height = min(90, max(24, max_lines * 14 + 6))

    _create_detail_sheet("2. 전체 권고 명세", items)
    _create_detail_sheet("3. EC2 · EBS", [i for i in items if i["category"] in ("EC2", "EBS")])
    _create_detail_sheet("4. RDS · ECS · Lambda", [i for i in items if i["category"] in ("RDS", "ECS", "Lambda")])
    _create_detail_sheet("5. 유휴 리소스", [i for i in items if i["category"] == "Idle"])
    _create_detail_sheet("6. 확장지원·네트워크·스토리지", [i for i in items if i["category"] in ("ExtendedSupport", "Network", "StorageLifecycle")])

    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    return buf.read()


# ─────────────────────────────────────────────────────────────
# 2. WORD (.docx) HELPERS & REPORT
# ─────────────────────────────────────────────────────────────
def _docx_shade_cell(cell, hex_color: str):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def _docx_cell_margins(cell, top=80, bottom=80, left=110, right=110):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def _docx_table_borders(table, color: str = "CBD5E1", sz: str = "4"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:right w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideH w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideV w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'</w:tblBorders>'
    )
    tblPr.append(borders)


def _docx_no_borders(table):
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        '<w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/>'
        '<w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/>'
        '</w:tblBorders>'
    )
    tblPr.append(borders)


def _docx_repeat_header(row):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))


def _docx_cant_split(row):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))


def _docx_add_accent_heading(doc: Document, text: str):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(6)
    pPr = p._p.get_or_add_pPr()
    pBdr = parse_xml(f'<w:pBdr {nsdecls("w")}><w:left w:val="single" w:sz="24" w:space="8" w:color="2563EB"/></w:pBdr>')
    pPr.append(pBdr)
    r = p.add_run(text)
    r.font.name = "Malgun Gothic"
    r.font.size = Pt(13)
    r.font.bold = True
    r.font.color.rgb = RGBColor(15, 23, 42)
    return p


def _docx_set_font(run, size: float = 9.5, bold: bool = False, rgb=(15, 23, 42)):
    run.font.name = "Malgun Gothic"
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = RGBColor(*rgb)


def generate_word_report(data: Dict[str, Any], krw_rate: float = 1384.5) -> bytes:
    """
    Generates a consulting-grade Korean Executive & Technical Word (.docx) Report.
    """
    doc = Document()
    style = doc.styles["Normal"]
    style.font.name = "Malgun Gothic"
    style.font.size = Pt(9.5)

    meta = data.get("metadata", {})
    kpis = data.get("kpis", {})
    items = data.get("items", [])
    by_cat = data.get("byCategory", {})
    action_plan = data.get("actionPlan", {})
    ce = data.get("costExplorer", {})
    fx_info = data.get("exchangeRateInfo", {})
    fx_source = fx_info.get("source", "AWS Invoice / 기준환율")

    monthly_usd = float(kpis.get("totalMonthlySavingsUsd", 0.0) or 0.0)
    annual_usd = float(kpis.get("totalAnnualSavingsUsd", 0.0) or 0.0)
    quick_usd = float(kpis.get("quickWinMonthlySavingsUsd", 0.0) or 0.0)
    co_status = meta.get("computeOptimizerStatus", "Active")

    # Page 1 Setup (Portrait, clean margins, running header/footer suppressed on cover)
    sec1 = doc.sections[0]
    sec1.page_width = Cm(21.0)
    sec1.page_height = Cm(29.7)
    sec1.left_margin = Cm(1.6)
    sec1.right_margin = Cm(1.6)
    sec1.top_margin = Cm(1.5)
    sec1.bottom_margin = Cm(1.5)
    sec1.different_first_page_header_footer = True

    hdr_p = sec1.header.paragraphs[0]
    hdr_p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    _docx_set_font(hdr_p.add_run(f"AWS Compute Optimizer FinOps Studio  |  계정 {meta.get('accountId', '-')}"), size=8, rgb=(100, 116, 139))
    ftr_p = sec1.footer.paragraphs[0]
    ftr_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    _docx_set_font(ftr_p.add_run(f"환율: 1 USD = ₩{krw_rate:,.2f} ({fx_source})  ·  추정치 기준 (운영 적용 전 스테이징 검증 권장)"), size=8, rgb=(100, 116, 139))

    # ── Cover Page ──
    banner = doc.add_table(rows=1, cols=1)
    banner.alignment = WD_TABLE_ALIGNMENT.CENTER
    _docx_no_borders(banner)
    bc = banner.rows[0].cells[0]
    _docx_shade_cell(bc, "0F172A")
    _docx_cell_margins(bc, top=420, bottom=420, left=380, right=380)
    p_kicker = bc.paragraphs[0]
    _docx_set_font(p_kicker.add_run("AWS WELL-ARCHITECTED COST OPTIMIZATION ASSESSMENT"), size=9.5, bold=True, rgb=(147, 197, 253))
    p_title = bc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(12)
    p_title.paragraph_format.space_after = Pt(8)
    _docx_set_font(p_title.add_run("AWS Compute Optimizer\n비용 최적화 진단 보고서"), size=26, bold=True, rgb=(255, 255, 255))
    p_sub = bc.add_paragraph()
    _docx_set_font(p_sub.add_run("인프라 라이트사이징 · 유휴 자원 정리 · Extended Support · 네트워크 & 스토리지 FinOps 종합"), size=10.5, rgb=(203, 213, 225))
    # Blue bottom accent bar
    bdr_bar = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:bottom w:val="single" w:sz="48" w:space="0" w:color="2563EB"/></w:tcBorders>')
    bc._tc.get_or_add_tcPr().append(bdr_bar)

    doc.add_paragraph().paragraph_format.space_after = Pt(12)

    meta_tbl = doc.add_table(rows=0, cols=2)
    meta_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    _docx_table_borders(meta_tbl, "CBD5E1", "4")
    meta_rows = [
        ("진단 대상 계정", f"{meta.get('accountId', '-')} ({meta.get('accountAlias', '-')})"),
        ("대상 리전 / 분석 기간", f"{meta.get('region', '-')} (최근 {meta.get('lookBackPeriodInDays', 14)}일 CloudWatch 지표)"),
        ("Compute Optimizer 상태", f"{co_status}"),
        ("EC2 아키텍처 권고 기준", "Graviton(ARM64) 포함" if meta.get("allowEc2Graviton") else "x86 동일 아키텍처 전용 (Graviton 제외)"),
        ("적용 환율", f"1 USD = ₩{krw_rate:,.2f} ({fx_source})"),
        ("보고서 생성 일시", datetime.now().strftime("%Y-%m-%d %H:%M")),
    ]
    for idx, (k, v) in enumerate(meta_rows):
        row = meta_tbl.add_row()
        _docx_cant_split(row)
        c0, c1 = row.cells[0], row.cells[1]
        c0.width = Cm(5.5)
        c1.width = Cm(12.3)
        bg = "F8FAFC" if idx % 2 == 0 else "FFFFFF"
        _docx_shade_cell(c0, "F1F5F9")
        _docx_shade_cell(c1, bg)
        _docx_cell_margins(c0, 100, 100, 140, 140)
        _docx_cell_margins(c1, 100, 100, 140, 140)
        _docx_set_font(c0.paragraphs[0].add_run(k), size=9.5, bold=True, rgb=(71, 85, 105))
        _docx_set_font(c1.paragraphs[0].add_run(v), size=9.5, bold=(idx == 0), rgb=(15, 23, 42))

    doc.add_paragraph().paragraph_format.space_after = Pt(14)

    hl_tbl = doc.add_table(rows=1, cols=1)
    _docx_no_borders(hl_tbl)
    hc = hl_tbl.rows[0].cells[0]
    _docx_shade_cell(hc, "FFF7ED")
    _docx_cell_margins(hc, 180, 180, 220, 220)
    hc._tc.get_or_add_tcPr().append(parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        '<w:left w:val="single" w:sz="36" w:space="0" w:color="EA580C"/>'
        '<w:top w:val="single" w:sz="4" w:space="0" w:color="FED7AA"/>'
        '<w:right w:val="single" w:sz="4" w:space="0" w:color="FED7AA"/>'
        '<w:bottom w:val="single" w:sz="4" w:space="0" w:color="FED7AA"/>'
        '</w:tcBorders>'
    ))
    _docx_set_font(hc.paragraphs[0].add_run("핵심 진단 결과 요약"), size=9.5, bold=True, rgb=(154, 52, 18))
    hp = hc.add_paragraph()
    hp.paragraph_format.space_before = Pt(4)
    _docx_set_font(hp.add_run(f"월 ${monthly_usd:,.2f} (₩{monthly_usd * krw_rate:,.0f})  /  연 ${annual_usd:,.2f} (₩{annual_usd * krw_rate:,.0f}) 절감 가능"), size=14.5, bold=True, rgb=(234, 88, 12))
    hp2 = hc.add_paragraph()
    _docx_set_font(hp2.add_run(f"전체 분석 {kpis.get('totalResourcesAnalyzed', 0)}건 중 최적화 대상 {kpis.get('optimizableResourcesCount', 0)}건 · 성능 병목 위험 {kpis.get('performanceRiskCount', 0)}건"), size=9.5, rgb=(71, 85, 105))

    doc.add_page_break()

    # ── Section 1: Executive Summary & KPI Cards ──
    _docx_add_accent_heading(doc, "1. 경영진 요약 (Executive Summary)")
    bill_usd = float(ce.get("lastMonthTotalUsd", 0.0) or 0.0)
    bill_pct = ce.get("savingsVsBillPercentage")
    summary_p = doc.add_paragraph(
        f"총 {kpis.get('totalResourcesAnalyzed', 0)}개의 AWS 리소스를 분석한 결과, {kpis.get('optimizableResourcesCount', 0)}개 리소스에서 "
        f"월간 약 ${monthly_usd:,.2f} (약 ₩{monthly_usd * krw_rate:,.0f}), 연간 약 ${annual_usd:,.2f} (약 ₩{annual_usd * krw_rate:,.0f})의 비용 절감 기회가 식별되었습니다."
        + (f" 이는 최근 30일 청구액(${bill_usd:,.0f}) 대비 약 {bill_pct}% 수준입니다." if bill_usd > 0 and bill_pct else "")
    )
    summary_p.paragraph_format.space_after = Pt(10)

    kpi_tbl = doc.add_table(rows=1, cols=4)
    kpi_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    _docx_no_borders(kpi_tbl)
    cards = [
        ("예상 월 절감액", f"${monthly_usd:,.2f}", f"₩{monthly_usd * krw_rate:,.0f}/월", "FFF7ED", "EA580C"),
        ("예상 연 절감액", f"${annual_usd:,.0f}", f"₩{annual_usd * krw_rate:,.0f}/년", "EFF6FF", "2563EB"),
        ("Quick Win", f"${quick_usd:,.0f}/월", f"연 ₩{quick_usd * 12 * krw_rate:,.0f}", "ECFDF5", "059669"),
        ("성능 병목 위험", f"{kpis.get('performanceRiskCount', 0)}건", f"전체 {kpis.get('totalResourcesAnalyzed', 0)}건 중", "FFF1F2" if kpis.get("performanceRiskCount", 0) > 0 else "F8FAFC", "DC2626" if kpis.get("performanceRiskCount", 0) > 0 else "334155"),
    ]
    for i, (lbl, main_v, sub_v, bg, top_c) in enumerate(cards):
        c = kpi_tbl.rows[0].cells[i]
        _docx_shade_cell(c, bg)
        _docx_cell_margins(c, 120, 120, 110, 110)
        c._tc.get_or_add_tcPr().append(parse_xml(
            f'<w:tcBorders {nsdecls("w")}>'
            f'<w:top w:val="single" w:sz="28" w:space="0" w:color="{top_c}"/>'
            '<w:left w:val="single" w:sz="6" w:space="0" w:color="FFFFFF"/>'
            '<w:right w:val="single" w:sz="6" w:space="0" w:color="FFFFFF"/>'
            '<w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>'
            '</w:tcBorders>'
        ))
        _docx_set_font(c.paragraphs[0].add_run(lbl), size=8.5, bold=True, rgb=(71, 85, 105))
        mp = c.add_paragraph()
        _docx_set_font(mp.add_run(main_v), size=13.5, bold=True, rgb=(int(top_c[0:2], 16), int(top_c[2:4], 16), int(top_c[4:6], 16)))
        sp = c.add_paragraph()
        _docx_set_font(sp.add_run(sub_v), size=8, rgb=(71, 85, 105))

    # ── Section 2: Category Breakdown ──
    _docx_add_accent_heading(doc, "2. 카테고리별 비용 절감 요약")
    cat_tbl = doc.add_table(rows=1, cols=5)
    cat_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    _docx_table_borders(cat_tbl, "CBD5E1", "4")
    cat_hdr = ["리소스 카테고리", "대상 / 전체", "월간 절감 (USD)", "연간 절감 (KRW)", "비중"]
    _docx_repeat_header(cat_tbl.rows[0])
    for i, h in enumerate(cat_hdr):
        c = cat_tbl.rows[0].cells[i]
        _docx_shade_cell(c, "0F172A")
        _docx_cell_margins(c, 90, 90, 100, 100)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT if i == 0 else (WD_ALIGN_PARAGRAPH.CENTER if i == 1 else WD_ALIGN_PARAGRAPH.RIGHT)
        _docx_set_font(p.add_run(h), size=9, bold=True, rgb=(255, 255, 255))

    total_cat_usd = sum(float(v.get("monthlySavingsUsd", 0.0) or 0.0) for v in by_cat.values())
    for idx, (cat_key, cat_obj) in enumerate(sorted(by_cat.items(), key=lambda x: float(x[1].get("monthlySavingsUsd", 0.0) or 0.0), reverse=True)):
        row = cat_tbl.add_row()
        _docx_cant_split(row)
        bg = "F8FAFC" if idx % 2 == 1 else "FFFFFF"
        m_val = float(cat_obj.get("monthlySavingsUsd", 0.0) or 0.0)
        a_val = float(cat_obj.get("annualSavingsUsd", 0.0) or 0.0)
        share = (m_val / total_cat_usd * 100) if total_cat_usd > 0 else 0.0
        vals = [
            CAT_LABEL_MAP.get(cat_key, cat_key),
            f"{cat_obj.get('optimizableCount', 0)} / {cat_obj.get('count', 0)}",
            f"${m_val:,.2f}",
            f"₩{a_val * krw_rate:,.0f}",
            f"{share:.1f}%",
        ]
        for i, v in enumerate(vals):
            c = row.cells[i]
            _docx_shade_cell(c, bg)
            _docx_cell_margins(c, 75, 75, 100, 100)
            p = c.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT if i == 0 else (WD_ALIGN_PARAGRAPH.CENTER if i == 1 else WD_ALIGN_PARAGRAPH.RIGHT)
            _docx_set_font(p.add_run(v), size=9, bold=(i == 0), rgb=(4, 120, 87) if i == 3 and m_val > 0 else (15, 23, 42))

    # ── Section 3: 3-Phase Roadmap ──
    _docx_add_accent_heading(doc, "3. 단계별 실행 로드맵 (3-Phase Action Plan)")
    phases = [
        ("PHASE 1 · 즉시 실행 (Quick Wins / 저위험)", action_plan.get("phase1QuickWins", [])[:6], "ECFDF5", "047857"),
        ("PHASE 2 · 아키텍처 현대화 및 업그레이드", action_plan.get("phase2ArchModernization", [])[:6], "EFF6FF", "1D4ED8"),
        ("PHASE 3 · 성능 병목 해소 (Underprovisioned)", action_plan.get("phase3PerformanceStabilization", [])[:6], "FFF1F2", "BE123C"),
    ]
    for title_txt, plist, bg_hex, fg_hex in phases:
        pbox = doc.add_table(rows=1, cols=1)
        _docx_no_borders(pbox)
        pc = pbox.rows[0].cells[0]
        _docx_shade_cell(pc, bg_hex)
        _docx_cell_margins(pc, 90, 90, 140, 140)
        pc._tc.get_or_add_tcPr().append(parse_xml(f'<w:tcBorders {nsdecls("w")}><w:left w:val="single" w:sz="24" w:space="0" w:color="{fg_hex}"/></w:tcBorders>'))
        _docx_set_font(pc.paragraphs[0].add_run(f"{title_txt}  ({len(plist)}건 표시)"), size=9.5, bold=True, rgb=(int(fg_hex[0:2], 16), int(fg_hex[2:4], 16), int(fg_hex[4:6], 16)))
        if plist:
            for it in plist:
                bp = pc.add_paragraph()
                bp.paragraph_format.space_before = Pt(2)
                bp.paragraph_format.space_after = Pt(2)
                _docx_set_font(bp.add_run(f"• [{it['category']}] {it['name']}: "), size=8.5, bold=True)
                _docx_set_font(bp.add_run(f"{it['currentConfig']} → {it['recommendedConfig']} (월 ${it['monthlySavingsUsd']:,.2f})"), size=8.5, rgb=(51, 65, 85))
        else:
            bp = pc.add_paragraph()
            _docx_set_font(bp.add_run("• 해당 단계의 추가 조치 대상 리소스가 없습니다."), size=8.5, rgb=(100, 116, 139))
        doc.add_paragraph().paragraph_format.space_after = Pt(4)

    # ── Section 4: Landscape Detail Table ──
    sec2 = doc.add_section(WD_SECTION.NEW_PAGE)
    sec2.orientation = WD_ORIENT.LANDSCAPE
    sec2.page_width = Cm(29.7)
    sec2.page_height = Cm(21.0)
    sec2.left_margin = Cm(1.2)
    sec2.right_margin = Cm(1.2)
    sec2.top_margin = Cm(1.3)
    sec2.bottom_margin = Cm(1.3)
    sec2.different_first_page_header_footer = False

    _docx_add_accent_heading(doc, f"4. 리소스별 상세 최적화 권고 명세 (총 {len(items)}건)")
    det_tbl = doc.add_table(rows=1, cols=6)
    det_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    det_tbl.autofit = False
    _docx_table_borders(det_tbl, "CBD5E1", "4")
    _docx_repeat_header(det_tbl.rows[0])
    det_widths = [Cm(2.4), Cm(5.0), Cm(2.8), Cm(6.8), Cm(6.8), Cm(3.3)]
    det_hdr = ["유형", "리소스명 / ID", "진단 상태", "현재 → 권고 스펙", "사용률 근거 / 가이드", "월 절감액"]
    for i, (h, w) in enumerate(zip(det_hdr, det_widths)):
        c = det_tbl.rows[0].cells[i]
        c.width = w
        _docx_shade_cell(c, "0F172A")
        _docx_cell_margins(c, 85, 85, 80, 80)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER if i == 2 else (WD_ALIGN_PARAGRAPH.RIGHT if i == 5 else WD_ALIGN_PARAGRAPH.LEFT)
        _docx_set_font(p.add_run(h), size=8.5, bold=True, rgb=(255, 255, 255))

    for idx, item in enumerate(items):
        row = det_tbl.add_row()
        _docx_cant_split(row)
        bg = "F8FAFC" if idx % 2 == 1 else "FFFFFF"
        fc = _finding_colors(item.get("finding"), item.get("category", ""))
        m_val = float(item.get("monthlySavingsUsd", 0.0) or 0.0)
        if _is_opt_same(item):
            spec_txt = f"현재: {item['currentConfig']}\n→ [적정 유지] 변경 불필요"
        else:
            spec_txt = f"현재: {item['currentConfig']}\n→ 권고: {item['recommendedConfig']}"
            if item.get("alternativeConfig"):
                spec_txt += f"\n(x86 대안: {item['alternativeConfig']})"
        util_txt = f"{item.get('utilizationSummary', '')}\n→ {item.get('actionGuidance', '')}"
        sav_txt = "-" if m_val <= 0 else f"${m_val:,.2f}/월\n연 ₩{item['annualSavingsUsd'] * krw_rate:,.0f}\n(-{item['savingsPercentage']}%)"

        vals = [
            item.get("category", ""),
            f"{item.get('name', '')}\n{item.get('id', '')}\nEnv: {item.get('environment', '-')} · Owner: {item.get('owner', '-')}",
            fc["label"],
            spec_txt,
            util_txt,
            sav_txt,
        ]
        for i, (v, w) in enumerate(zip(vals, det_widths)):
            c = row.cells[i]
            c.width = w
            c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            _docx_cell_margins(c, 65, 65, 75, 75)
            _docx_shade_cell(c, fc["bg"] if i == 2 else bg)
            p = c.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER if i == 2 else (WD_ALIGN_PARAGRAPH.RIGHT if i == 5 else WD_ALIGN_PARAGRAPH.LEFT)
            rgb = (int(fc["fg"][0:2], 16), int(fc["fg"][2:4], 16), int(fc["fg"][4:6], 16)) if i == 2 else ((234, 88, 12) if i == 5 and m_val > 0 else (15, 23, 42))
            _docx_set_font(p.add_run(v), size=7.8, bold=(i in (0, 2) or (i == 5 and m_val > 0)), rgb=rgb)

    buf = io.BytesIO()
    doc.save(buf)
    buf.seek(0)
    return buf.read()


# ─────────────────────────────────────────────────────────────
# 3. EXECUTIVE HTML / PDF REPORT
# ─────────────────────────────────────────────────────────────
def generate_executive_html_report(data: Dict[str, Any], krw_rate: float = 1384.5) -> str:
    """
    Generates a standalone, consulting-grade print-ready Executive HTML/PDF Report.
    """
    meta = data.get("metadata", {})
    kpis = data.get("kpis", {})
    items = data.get("items", [])
    by_cat = data.get("byCategory", {})
    action_plan = data.get("actionPlan", {})
    ce = data.get("costExplorer", {})
    fx_info = data.get("exchangeRateInfo", {})
    fx_source = fx_info.get("source", "AWS Invoice / 기준환율")

    monthly_usd = float(kpis.get("totalMonthlySavingsUsd", 0.0) or 0.0)
    annual_usd = float(kpis.get("totalAnnualSavingsUsd", 0.0) or 0.0)
    quick_usd = float(kpis.get("quickWinMonthlySavingsUsd", 0.0) or 0.0)
    co_status = str(meta.get("computeOptimizerStatus", "Active"))
    collected_str = str(meta.get("collectedAt", ""))[:19].replace("T", " ") or datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    bill_usd = float(ce.get("lastMonthTotalUsd", 0.0) or 0.0)
    bill_pct = ce.get("savingsVsBillPercentage")

    def fmt_usd(v: float) -> str:
        return f"${float(v or 0.0):,.2f}"

    def fmt_krw(v: float) -> str:
        return f"₩{round(float(v or 0.0) * krw_rate):,}"

    # Inline SVG Category Bar Chart
    cat_entries = sorted(by_cat.items(), key=lambda x: float(x[1].get("monthlySavingsUsd", 0.0) or 0.0), reverse=True)
    max_cat = max([float(c.get("monthlySavingsUsd", 0.0) or 0.0) for _, c in cat_entries] + [1.0])
    total_cat = sum(float(c.get("monthlySavingsUsd", 0.0) or 0.0) for _, c in cat_entries)
    colors = ["#2563eb", "#ea580c", "#059669", "#7c3aed", "#0891b2", "#d97706", "#dc2626", "#475569", "#64748b"]

    svg_rows = []
    cat_table_rows = []
    for idx, (k, c) in enumerate(cat_entries):
        m_val = float(c.get("monthlySavingsUsd", 0.0) or 0.0)
        a_val = float(c.get("annualSavingsUsd", 0.0) or 0.0)
        col = colors[idx % len(colors)]
        bar_w = max(4 if m_val > 0 else 0, round((m_val / max_cat) * 320))
        pct_num = round((m_val / max_cat) * 100)
        share = f"{(m_val / total_cat * 100):.1f}" if total_cat > 0 else "0.0"
        y = 16 + idx * 30
        label = _esc(CAT_LABEL_MAP.get(k, k))
        svg_rows.append(
            f'<text x="0" y="{y + 13}" font-size="11.5" font-weight="600" fill="#1e293b">{label} ({c.get("optimizableCount", 0)}/{c.get("count", 0)})</text>'
            f'<rect x="190" y="{y + 2}" width="320" height="14" rx="7" fill="#e2e8f0" />'
            f'<rect x="190" y="{y + 2}" width="{bar_w}" height="14" rx="7" fill="{col}" />'
            f'<text x="520" y="{y + 13}" font-size="11.5" font-weight="700" fill="#0f172a">{fmt_usd(m_val)}/월 ({share}%)</text>'
        )
        bar_pct = max(pct_num, 4 if m_val > 0 else 0)
        cat_table_rows.append(
            f'<tr style="background:{"#f8fafc" if idx % 2 == 1 else "#ffffff"};">'
            f'<td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; font-weight:700;">{label}</td>'
            f'<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">{c.get("optimizableCount", 0)} / {c.get("count", 0)}</td>'
            f'<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;"><table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;"><tr><td width="{bar_pct}%" style="background:{col}; height:8px; font-size:1px;">&nbsp;</td><td width="{100 - bar_pct}%" style="background:#e2e8f0; height:8px; font-size:1px;">&nbsp;</td></tr></table></td>'
            f'<td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700; white-space:nowrap;">{fmt_usd(m_val)}</td>'
            f'<td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#047857; font-weight:600; white-space:nowrap;">{fmt_krw(a_val)}</td>'
            f'<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right; color:#475569;">{share}%</td></tr>'
        )
    svg_h = max(60, 28 + len(cat_entries) * 30)
    svg_html = f'<svg viewBox="0 0 680 {svg_h}" width="100%" style="max-width:100%; height:auto; display:block;" xmlns="http://www.w3.org/2000/svg">{"".join(svg_rows)}</svg>'

    p1 = action_plan.get("phase1QuickWins", [])
    p2 = action_plan.get("phase2ArchModernization", [])
    p3 = action_plan.get("phase3PerformanceStabilization", [])
    top_qw = (p1 if p1 else sorted([i for i in items if float(i.get("monthlySavingsUsd", 0.0) or 0.0) > 0], key=lambda x: float(x.get("monthlySavingsUsd", 0.0) or 0.0), reverse=True))[:5]
    qw_rows = "".join(
        f'<tr style="background:{"#f8fafc" if idx % 2 == 1 else "#ffffff"};">'
        f'<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:800; color:#1d4ed8;">{idx + 1}</td>'
        f'<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;"><strong>{_esc(it.get("name"))}</strong><br/><span style="font-size:10px; color:#64748b;">{_esc(it.get("category"))} · {_esc(it.get("id"))}</span></td>'
        f'<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; font-size:11px; color:#334155;">{_esc(it.get("currentConfig"))} → <strong style="color:#ea580c;">{_esc(it.get("recommendedConfig"))}</strong></td>'
        f'<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:800; color:#ea580c; white-space:nowrap;">{fmt_usd(it.get("monthlySavingsUsd", 0))}/월<br/><span style="font-size:10px; color:#475569; font-weight:600;">연 {fmt_krw(it.get("annualSavingsUsd", 0))}</span></td></tr>'
        for idx, it in enumerate(top_qw)
    )

    seen_warns = set()
    warn_list = []
    for it in items:
        w = it.get("compatibilityWarning")
        if w and w not in seen_warns:
            seen_warns.add(w)
            warn_list.append((it.get("category"), it.get("name"), w))
    warn_html = ""
    if warn_list:
        bullets = "".join(f'<div style="font-size:11px; color:#78350f; margin-bottom:4px;">• <strong>[{_esc(cat)} · {_esc(nm)}]</strong> {_esc(msg)}</div>' for cat, nm, msg in warn_list[:6])
        warn_html = f'<div style="margin-top:16px; border:1px solid #fcd34d; background:#fffbeb; border-left:5px solid #d97706; border-radius:6px; padding:12px 16px;"><div style="font-size:12.5px; font-weight:800; color:#92400e; margin-bottom:6px;">⚠️ 주요 아키텍처 / 운영 사전 확인 사항 ({len(warn_list)}건)</div>{bullets}</div>'

    detail_rows = []
    for idx, item in enumerate(items):
        fc = _finding_colors(item.get("finding"), item.get("category", ""))
        m_val = float(item.get("monthlySavingsUsd", 0.0) or 0.0)
        is_opt = _is_opt_same(item)
        details = item.get("detailItems") or []
        spec_html = (
            '<div style="margin-top:3px;"><span style="display:inline-block; background:#d1fae5; color:#065f46; border:1px solid #6ee7b7; font-size:9.5px; font-weight:700; padding:1px 6px; border-radius:4px;">적정 유지</span> <span style="color:#059669; font-weight:700; font-size:11px;">스펙 변경 불필요</span></div>'
            if is_opt
            else f'<div style="margin-top:3px;"><span style="display:inline-block; background:#dc2626; color:#fff; font-size:9.5px; font-weight:700; padding:1px 5px; border-radius:3px;">권고</span> <span style="color:#ea580c; font-weight:800; font-size:11px;">{_esc(item.get("recommendedConfig"))}</span></div>'
        )
        w_inline = f'<div style="margin-top:4px; padding:3px 6px; border-radius:3px; background:#fef3c7; border:1px solid #fcd34d; color:#92400e; font-size:9.5px;">{_esc(item["compatibilityWarning"])}</div>' if item.get("compatibilityWarning") else ""
        d_inline = f'<div style="margin-top:3px; font-size:9.5px; color:#475569;">📋 대상 상위 {len(details)}건: {_esc(", ".join(str(x) for x in details[:3]))}{f" 외 {len(details) - 3}건" if len(details) > 3 else ""}</div>' if details else ""
        sav_html = (
            '<span style="color:#94a3b8;">-</span>'
            if m_val <= 0
            else f'<div style="font-weight:800; font-size:12.5px; color:#ea580c;">{fmt_usd(m_val)}<span style="font-size:10px; color:#64748b; font-weight:400;">/월</span></div><div style="font-size:10px; color:#047857; font-weight:700;">연 {fmt_krw(item.get("annualSavingsUsd", 0))}</div><div style="font-size:9.5px; color:#c2410c; font-weight:700;">(-{item.get("savingsPercentage", 0)}%)</div>'
        )
        detail_rows.append(
            f'<tr style="background:{"#f8fafc" if idx % 2 == 1 else "#ffffff"}; page-break-inside:avoid; break-inside:avoid;">'
            f'<td style="padding:8px; border-bottom:1px solid #e2e8f0; font-weight:700; font-size:10.5px;">{_esc(item.get("category"))}</td>'
            f'<td style="padding:8px; border-bottom:1px solid #e2e8f0;"><div style="font-weight:700; font-size:11px;">{_esc(item.get("name"))}</div><div style="font-size:9.5px; color:#64748b; font-family:Consolas, monospace;">{_esc(item.get("id"))}</div><div style="font-size:9.5px; color:#475569; margin-top:2px;">{_esc(item.get("region") or meta.get("region") or "-")} · Env: {_esc(item.get("environment"))} · Owner: {_esc(item.get("owner"))}</div></td>'
            f'<td style="padding:8px 6px; border-bottom:1px solid #e2e8f0; text-align:center; white-space:nowrap;"><span style="display:inline-block; padding:2px 8px; border-radius:99px; font-size:9.5px; font-weight:700; background:#{fc["bg"]}; color:#{fc["fg"]}; border:1px solid #{fc["bd"]};">{_esc(fc["label"])}</span></td>'
            f'<td style="padding:8px; border-bottom:1px solid #e2e8f0;"><div style="color:#475569; font-size:10.5px;">현재: <span style="font-family:Consolas, monospace;">{_esc(item.get("currentConfig"))}</span></div>{spec_html}{w_inline}</td>'
            f'<td style="padding:8px; border-bottom:1px solid #e2e8f0; font-size:10.5px; color:#334155;"><div>{_esc(item.get("utilizationSummary"))}</div><div style="font-size:10px; color:#475569; margin-top:2px;">→ {_esc(item.get("actionGuidance"))}</div>{d_inline}</td>'
            f'<td style="padding:8px; border-bottom:1px solid #e2e8f0; text-align:right; white-space:nowrap;">{sav_html}</td></tr>'
        )

    co_banner = ""
    if co_status.lower() != "active":
        co_banner = f'<div style="margin:14px 0; padding:10px 14px; border-radius:6px; background:#fffbeb; border:1px solid #f59e0b; color:#92400e; font-size:11.5px;"><strong>⚠️ Compute Optimizer 미가입({_esc(co_status)}) 안내:</strong> Extended Support, 네트워크, 스토리지·로그 점검 결과는 정상 수집되었습니다. AWS 콘솔에서 Compute Optimizer 무료 Opt-In 후 14일 뒤 재진단하면 EC2/EBS/RDS/ECS/Lambda 권고가 추가됩니다.</div>'

    p1_usd = sum(float(x.get("monthlySavingsUsd", 0.0) or 0.0) for x in p1)
    p2_usd = sum(float(x.get("monthlySavingsUsd", 0.0) or 0.0) for x in p2)
    bill_line = f'<div style="font-size:10px; color:#c2410c; font-weight:700; margin-top:3px;">최근 30일 청구액(${bill_usd:,.0f}) 대비 -{bill_pct}%</div>' if bill_usd > 0 and bill_pct is not None else ""

    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<title>AWS Compute Optimizer 비용 최적화 리포트 - {_esc(meta.get('accountId', 'AWS'))}</title>
<style>
  @page {{ size: A4 landscape; margin: 12mm 13mm; }}
  * {{ box-sizing: border-box; }}
  body {{ font-family: 'Pretendard', 'Malgun Gothic', -apple-system, sans-serif; color: #0f172a; margin: 0; padding: 24px 28px; background: #ffffff; line-height: 1.45; }}
  .no-print {{ margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 11px 18px; border-radius: 8px; font-size: 12.5px; }}
  .btn-print {{ background: #2563eb; color: #fff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 12px; }}
  h2.sec {{ font-size: 14.5px; font-weight: 800; color: #0f172a; margin: 20px 0 8px 0; padding-left: 10px; border-left: 4px solid #2563eb; }}
  table.data {{ width: 100%; border-collapse: collapse; margin-top: 6px; }}
  table.data thead {{ display: table-header-group; }}
  table.data th {{ background: #0f172a; color: #ffffff; text-align: left; padding: 8px; font-size: 10.5px; font-weight: 700; }}
  .page-break {{ page-break-before: always; break-before: page; }}
  @media print {{ .no-print {{ display: none !important; }} body {{ padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }} }}
</style>
</head>
<body>
  <div class="no-print">
    <div><strong>AWS Compute Optimizer 경영진 보고서 미리보기</strong> — 인쇄(Ctrl+P) → <em>PDF로 저장</em>(A4 가로, 배경 그래픽 체크)을 권장합니다.</div>
    <button class="btn-print" onclick="window.print()">🖨️ PDF 저장 / 인쇄</button>
  </div>

  <div style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 65%,#1d4ed8 100%); color:#fff; border-radius:10px; padding:22px 26px; margin-bottom:18px; display:flex; justify-content:space-between; align-items:flex-end; gap:20px;">
    <div>
      <div style="font-size:10.5px; letter-spacing:1.4px; color:#93c5fd; font-weight:700; margin-bottom:6px;">AWS WELL-ARCHITECTED COST OPTIMIZATION REPORT</div>
      <h1 style="margin:0; font-size:24px; font-weight:800;">AWS Compute Optimizer 비용 최적화 진단 리포트</h1>
      <div style="margin-top:6px; font-size:12px; color:#cbd5e1;">인프라 라이트사이징 · 유휴 자원 · Extended Support · 네트워크 &amp; 스토리지 FinOps 종합</div>
    </div>
    <div style="text-align:right; font-size:11px; color:#e2e8f0; line-height:1.65; white-space:nowrap;">
      <div><strong>Account:</strong> {_esc(meta.get('accountId', '-'))} ({_esc(meta.get('accountAlias', '-'))})</div>
      <div><strong>Region:</strong> {_esc(meta.get('region', '-'))} &nbsp;|&nbsp; <strong>CO:</strong> {_esc(co_status)}</div>
      <div><strong>환율:</strong> ₩{krw_rate:,.2f}/USD ({_esc(fx_source)})</div>
      <div><strong>진단일:</strong> {_esc(collected_str)} UTC</div>
    </div>
  </div>

  {co_banner}

  <h2 class="sec" style="margin-top:0;">1. 경영진 핵심 요약 (Executive Summary)</h2>
  <table width="100%" cellpadding="0" cellspacing="8" style="border-collapse:separate; margin:0 -8px 8px -8px;">
    <tr>
      <td width="25%" style="border:1px solid #fed7aa; border-top:4px solid #ea580c; border-radius:6px; padding:12px 14px; background:#fff7ed; vertical-align:top;">
        <div style="font-size:10.5px; color:#9a3412; font-weight:700;">예상 월간 총 절감액</div>
        <div style="font-size:21px; font-weight:800; color:#ea580c; margin-top:4px;">{fmt_usd(monthly_usd)}</div>
        <div style="font-size:11.5px; font-weight:700; color:#0f172a; margin-top:2px;">월 약 {fmt_krw(monthly_usd)}</div>
        {bill_line}
      </td>
      <td width="25%" style="border:1px solid #bfdbfe; border-top:4px solid #2563eb; border-radius:6px; padding:12px 14px; background:#eff6ff; vertical-align:top;">
        <div style="font-size:10.5px; color:#1e40af; font-weight:700;">예상 연간 총 절감액 (12개월)</div>
        <div style="font-size:21px; font-weight:800; color:#1d4ed8; margin-top:4px;">{fmt_usd(annual_usd)}</div>
        <div style="font-size:11.5px; font-weight:700; color:#0f172a; margin-top:2px;">연 약 {fmt_krw(annual_usd)}</div>
      </td>
      <td width="25%" style="border:1px solid #a7f3d0; border-top:4px solid #059669; border-radius:6px; padding:12px 14px; background:#ecfdf5; vertical-align:top;">
        <div style="font-size:10.5px; color:#065f46; font-weight:700;">Quick Win (즉시 조치)</div>
        <div style="font-size:21px; font-weight:800; color:#047857; margin-top:4px;">{fmt_usd(quick_usd)}<span style="font-size:12px;">/월</span></div>
        <div style="font-size:11px; color:#065f46; margin-top:2px;">난이도 Low 이하 · 연 {fmt_krw(quick_usd * 12)}</div>
      </td>
      <td width="25%" style="border:1px solid #cbd5e1; border-top:4px solid #0f172a; border-radius:6px; padding:12px 14px; background:#f8fafc; vertical-align:top;">
        <div style="font-size:10.5px; color:#475569; font-weight:700;">최적화 대상 / 성능 위험</div>
        <div style="font-size:21px; font-weight:800; color:#0f172a; margin-top:4px;">{kpis.get('optimizableResourcesCount', 0)}건 <span style="font-size:13px; color:#dc2626;">(위험 {kpis.get('performanceRiskCount', 0)})</span></div>
        <div style="font-size:11px; color:#475569; margin-top:2px;">전체 {kpis.get('totalResourcesAnalyzed', 0)}개 리소스 분석 완료</div>
      </td>
    </tr>
  </table>

  <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; border:1px solid #e2e8f0; background:#f8fafc; font-size:11px; margin-bottom:14px;">
    <tr>
      <td width="33%" style="border-right:1px solid #e2e8f0;"><strong>⏳ Extended Support:</strong> {kpis.get('extendedSupportCount', 0)}건 ({fmt_usd(kpis.get('extendedSupportMonthlyUsd', 0))}/월)</td>
      <td width="34%" style="border-right:1px solid #e2e8f0;"><strong>🌐 네트워크 점검:</strong> 미사용 EIP {kpis.get('unattachedEipCount', 0)}/{kpis.get('totalEipCount', 0)} · 유휴 ALB {kpis.get('idleOrNoTargetAlbCount', 0)}/{kpis.get('totalAlbCount', 0)} · NAT {kpis.get('idleOrRedundantNatGwCount', 0)}/{kpis.get('totalNatGwCount', 0)}</td>
      <td width="33%"><strong>🗄️ 스토리지·로그:</strong> 90일+ 스냅샷 {kpis.get('agedSnapshotCount', 0)}개({kpis.get('agedSnapshotTotalGb', 0)}GB) · 로그 {kpis.get('neverExpireLogGroupCount', 0)}개 · S3 {kpis.get('s3NoLifecycleBucketCount', 0)}개</td>
    </tr>
  </table>

  <h2 class="sec">2. 서비스 카테고리별 절감 기회 분석</h2>
  <div style="border:1px solid #e2e8f0; border-radius:6px; padding:12px 16px; background:#f8fafc; margin-bottom:10px;">{svg_html}</div>
  <table class="data">
    <thead>
      <tr>
        <th width="22%">카테고리</th>
        <th width="10%" style="text-align:center;">대상 / 전체</th>
        <th width="26%">절감 규모 비교</th>
        <th width="14%" style="text-align:right;">월간 절감 (USD)</th>
        <th width="18%" style="text-align:right;">연간 절감 (KRW)</th>
        <th width="10%" style="text-align:right;">비중</th>
      </tr>
    </thead>
    <tbody>{"".join(cat_table_rows)}</tbody>
  </table>

  <div class="page-break"></div>

  <h2 class="sec" style="margin-top:0;">3. 단계별 실행 로드맵 (3-Phase Action Plan)</h2>
  <table width="100%" cellpadding="0" cellspacing="8" style="border-collapse:separate; margin:0 -8px 12px -8px;">
    <tr>
      <td width="33%" style="border:1px solid #a7f3d0; border-left:5px solid #059669; background:#ecfdf5; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#065f46;">PHASE 1 · 즉시 실행 (Quick Wins)</div>
        <div style="font-size:16px; font-weight:800; color:#047857; margin:4px 0;">{len(p1)}건 · {fmt_usd(p1_usd)}/월</div>
        <div style="font-size:10.5px; color:#334155;">유휴 자원 정리, gp2→gp3 전환, 저위험 리사이징, 로그·S3 수명주기 정책 적용</div>
      </td>
      <td width="33%" style="border:1px solid #bfdbfe; border-left:5px solid #2563eb; background:#eff6ff; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#1e40af;">PHASE 2 · 아키텍처 현대화</div>
        <div style="font-size:16px; font-weight:800; color:#1d4ed8; margin:4px 0;">{len(p2)}건 · {fmt_usd(p2_usd)}/월</div>
        <div style="font-size:10.5px; color:#334155;">Graviton(ARM64) 전환, 버전 업그레이드(Extended Support 해소), RI/SP 재검토</div>
      </td>
      <td width="34%" style="border:1px solid #fecdd3; border-left:5px solid #dc2626; background:#fff1f2; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#9f1239;">PHASE 3 · 성능 위험 해소</div>
        <div style="font-size:16px; font-weight:800; color:#be123c; margin:4px 0;">{len(p3)}건 · 안정성 우선</div>
        <div style="font-size:10.5px; color:#334155;">Underprovisioned 리소스 스케일업 및 IOPS/Throughput 병목 해소</div>
      </td>
    </tr>
  </table>

  {f'<h2 class="sec">4. 우선 추진 Top {len(top_qw)} 절감 과제</h2><table class="data"><thead><tr><th width="6%" style="text-align:center;">순위</th><th width="28%">리소스명 / 식별자</th><th width="46%">변경 권고 요약</th><th width="20%" style="text-align:right;">예상 절감액</th></tr></thead><tbody>{qw_rows}</tbody></table>' if qw_rows else ''}
  {warn_html}

  <div class="page-break"></div>

  <h2 class="sec" style="margin-top:0;">5. 리소스별 상세 최적화 권고 명세 (총 {len(items)}건)</h2>
  <table class="data">
    <thead>
      <tr>
        <th width="10%">유형</th>
        <th width="20%">리소스명 / 식별자</th>
        <th width="12%" style="text-align:center;">진단 상태</th>
        <th width="24%">스펙 변경 권고 및 주의사항</th>
        <th width="22%">사용률 근거 및 실행 가이드</th>
        <th width="12%" style="text-align:right;">월 절감액</th>
      </tr>
    </thead>
    <tbody>{"".join(detail_rows)}</tbody>
  </table>

  <div style="margin-top:18px; padding-top:10px; border-top:1px solid #cbd5e1; font-size:10px; color:#64748b; display:flex; justify-content:space-between;">
    <span>AWS Compute Optimizer FinOps Studio · Well-Architected Cost Optimization Pillar 기반</span>
    <span>환율: 1 USD = ₩{krw_rate:,.2f} ({_esc(fx_source)}) · 추정치 기준(적용 전 스테이징 검증 권장)</span>
  </div>
</body>
</html>"""
