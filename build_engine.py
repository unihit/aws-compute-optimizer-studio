import os, json, shutil
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from backend.mock_data import get_sample_dataset
from backend.collector import normalize_dataset, generate_cloudshell_script

raw = get_sample_dataset()
state = normalize_dataset(raw)
cs_script = generate_cloudshell_script('auto')

header = f"""// AWS Compute Optimizer FinOps Studio - Client-Side Standalone Engine
// Auto-generated for zero-server / GitHub Pages deployment.
(function(window) {{
  'use strict';

  window.STUDIO_DEMO_RAW = {json.dumps(raw, ensure_ascii=False)};
  window.STUDIO_DEMO_STATE = {json.dumps(state, ensure_ascii=False)};
  window.CLOUDSHELL_SCRIPT = {json.dumps(cs_script, ensure_ascii=False)};
"""

body = r"""
  const REGIONAL_PRICING_TABLE = {
    'ap-northeast-2': { regionLabel: '서울 (ap-northeast-2)', natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07, albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-south-1': { regionLabel: '뭄바이 (ap-south-1)', natHourlyUsd: 0.056, natPerGbUsd: 0.056, natMonthlyFixedUsd: 40.88, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-south-2': { regionLabel: '하이데라바드 (ap-south-2)', natHourlyUsd: 0.056, natPerGbUsd: 0.056, natMonthlyFixedUsd: 40.88, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-northeast-1': { regionLabel: '도쿄 (ap-northeast-1)', natHourlyUsd: 0.062, natPerGbUsd: 0.062, natMonthlyFixedUsd: 45.26, albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-northeast-3': { regionLabel: '오사카 (ap-northeast-3)', natHourlyUsd: 0.062, natPerGbUsd: 0.062, natMonthlyFixedUsd: 45.26, albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-southeast-1': { regionLabel: '싱가포르 (ap-southeast-1)', natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-southeast-2': { regionLabel: '시드니 (ap-southeast-2)', natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.055, cwLogsPerGbUsd: 0.033 },
    'us-east-1': { regionLabel: '미국 버지니아 (us-east-1)', natHourlyUsd: 0.045, natPerGbUsd: 0.045, natMonthlyFixedUsd: 32.85, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'us-east-2': { regionLabel: '미국 오하이오 (us-east-2)', natHourlyUsd: 0.045, natPerGbUsd: 0.045, natMonthlyFixedUsd: 32.85, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'us-west-1': { regionLabel: '미국 캘리포니아 (us-west-1)', natHourlyUsd: 0.048, natPerGbUsd: 0.048, natMonthlyFixedUsd: 35.04, albHourlyUsd: 0.027, albMonthlyFixedUsd: 23.36, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.055, cwLogsPerGbUsd: 0.033 },
    'us-west-2': { regionLabel: '미국 오레곤 (us-west-2)', natHourlyUsd: 0.045, natPerGbUsd: 0.045, natMonthlyFixedUsd: 32.85, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'eu-west-1': { regionLabel: '아일랜드 (eu-west-1)', natHourlyUsd: 0.048, natPerGbUsd: 0.048, natMonthlyFixedUsd: 35.04, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'eu-central-1': { regionLabel: '프랑크푸르트 (eu-central-1)', natHourlyUsd: 0.048, natPerGbUsd: 0.048, natMonthlyFixedUsd: 35.04, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 }
  };

  function getRegionalPricing(region) {
    return REGIONAL_PRICING_TABLE[region] || {
      regionLabel: region || 'Global / Default',
      natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07,
      albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39,
      eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65,
      ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03
    };
  }

  function extractRegionFromArn(arn, fallback = 'ap-northeast-2') {
    if (arn && String(arn).startsWith('arn:aws:')) {
      const parts = String(arn).split(':');
      if (parts.length >= 4 && parts[3].trim()) {
        return parts[3].trim();
      }
    }
    return fallback;
  }

  function extractTag(tags, key, fallback = '-') {
    if (!Array.isArray(tags)) return fallback;
    const target = String(key || '').toLowerCase();
    for (const t of tags) {
      const k = String(t.key || t.Key || '').toLowerCase();
      if (k === target) {
        const v = t.value !== undefined ? t.value : t.Value;
        return v || fallback;
      }
    }
    return fallback;
  }

  function formatTags(tags) {
    if (!Array.isArray(tags)) return {};
    const out = {};
    for (const t of tags) {
      const k = t.key || t.Key;
      const v = t.value || t.Value;
      if (k) out[k] = v || '';
    }
    return out;
  }

  function extractMetric(metrics, namePrefix) {
    if (!Array.isArray(metrics)) return null;
    const prefix = String(namePrefix || '').toUpperCase();
    for (const m of metrics) {
      if (String(m.name || '').toUpperCase().startsWith(prefix)) {
        const v = m.value ?? m.statistic;
        return typeof v === 'number' ? Math.round(v * 10) / 10 : v;
      }
    }
    return null;
  }

  function normalizeFinding(f) {
    if (!f) return 'Optimized';
    const key = String(f).trim().toUpperCase().replace(/[_-]/g, '');
    if (key === 'OPTIMIZED') return 'Optimized';
    if (key === 'OVERPROVISIONED') return 'Overprovisioned';
    if (key === 'UNDERPROVISIONED') return 'Underprovisioned';
    if (key === 'NOTOPTIMIZED') return 'NotOptimized';
    if (key === 'UNAVAILABLE') return 'Unavailable';
    if (key === 'IDLE') return 'Idle';
    if (key === 'UNATTACHED') return 'Unattached';
    if (key === 'EXTENDEDSUPPORT') return 'ExtendedSupport';
    return String(f).trim() || 'Optimized';
  }

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isGraviton(instanceType, platformDiffs = []) {
    if (platformDiffs && platformDiffs.includes('Architecture')) return true;
    const fam = (instanceType || '').split('.')[0].toLowerCase();
    return fam.endsWith('g') || fam.endsWith('gd') || fam.endsWith('gn');
  }

  function mergeRawSnapshots(baseRaw, newRaw) {
    if (!baseRaw) return newRaw;
    if (!newRaw) return baseRaw;
    const merged = JSON.parse(JSON.stringify(baseRaw));
    const bMeta = merged.metadata || {};
    const nMeta = newRaw.metadata || {};

    const bAccts = new Set(String(bMeta.accountId || '').split(',').map(x => x.trim()).filter(Boolean));
    const nAccts = new Set(String(nMeta.accountId || '').split(',').map(x => x.trim()).filter(Boolean));
    for (const a of nAccts) bAccts.add(a);
    const allAccts = Array.from(bAccts).sort();

    const bRegs = new Set(String(bMeta.region || '').split(',').map(x => x.trim()).filter(Boolean));
    const nRegs = new Set(String(nMeta.region || '').split(',').map(x => x.trim()).filter(Boolean));
    for (const r of nRegs) bRegs.add(r);
    const allRegs = Array.from(bRegs).sort();

    merged.metadata = Object.assign({}, bMeta, {
      accountId: allAccts.length ? allAccts.join(', ') : 'Multi-Account',
      accountAlias: allAccts.length > 1 ? `Multi-Account (${allAccts.length}개 계정 통합)` : (nMeta.accountAlias || bMeta.accountAlias || 'aws-account'),
      region: allRegs.length ? allRegs.join(', ') : 'ap-northeast-2',
      collectedAt: nMeta.collectedAt || bMeta.collectedAt,
      sourceMode: 'merged_snapshots'
    });

    const listKeys = [
      ['ec2', 'instanceArn'],
      ['ebs', 'volumeArn'],
      ['rds', 'resourceArn'],
      ['ecs', 'serviceArn'],
      ['lambda', 'functionArn'],
      ['idle', 'resourceArn'],
      ['extendedSupport', 'resourceArn']
    ];
    for (const [key, idField] of listKeys) {
      const existing = Array.from(merged[key] || []);
      const seen = new Set(existing.map(x => String(x[idField] || x.resourceId || '')));
      for (const item of (newRaw[key] || [])) {
        const kVal = String(item[idField] || item.resourceId || '');
        if (!seen.has(kVal)) {
          existing.push(item);
          seen.add(kVal);
        }
      }
      merged[key] = existing;
    }

    const bNet = merged.networkAudit || { summary: {}, items: [] };
    const nNet = newRaw.networkAudit || { summary: {}, items: [] };
    const netSeen = new Set((bNet.items || []).map(x => String(x.resourceId || '')));
    const netItems = Array.from(bNet.items || []);
    for (const ni of (nNet.items || [])) {
      const k = String(ni.resourceId || '');
      if (!netSeen.has(k)) {
        netItems.push(ni);
        netSeen.add(k);
      }
    }
    const netSum = {};
    for (const sk of ['totalEipCount', 'unattachedEipCount', 'totalAlbCount', 'idleOrNoTargetAlbCount', 'totalNatGwCount', 'idleOrRedundantNatGwCount', 'missingS3EndpointVpcCount']) {
      netSum[sk] = Number((bNet.summary || {})[sk] || 0) + Number((nNet.summary || {})[sk] || 0);
    }
    merged.networkAudit = { summary: netSum, items: netItems };

    const bStg = merged.storageLifecycleAudit || { summary: {}, items: [] };
    const nStg = newRaw.storageLifecycleAudit || { summary: {}, items: [] };
    const stgSeen = new Set((bStg.items || []).map(x => String(x.resourceId || '')));
    const stgItems = Array.from(bStg.items || []);
    for (const si of (nStg.items || [])) {
      const k = String(si.resourceId || '');
      if (!stgSeen.has(k)) {
        stgItems.push(si);
        stgSeen.add(k);
      }
    }
    const stgSum = {};
    for (const sk of ['agedEbsSnapshotCount', 'agedEbsSnapshotTotalGb', 'agedRdsSnapshotCount', 'agedRdsSnapshotTotalGb', 'neverExpireLogGroupCount', 'neverExpireLogTotalGb', 's3NoLifecycleBucketCount']) {
      stgSum[sk] = Number((bStg.summary || {})[sk] || 0) + Number((nStg.summary || {})[sk] || 0);
    }
    merged.storageLifecycleAudit = { summary: stgSum, items: stgItems };

    const bCe = Number((merged.costExplorer || {}).lastMonthTotalUsd || 0);
    const nCe = Number((newRaw.costExplorer || {}).lastMonthTotalUsd || 0);
    merged.costExplorer = {
      lastMonthTotalUsd: Math.round((bCe + nCe) * 100) / 100,
      billingPeriod: '멀티 스냅샷 합산 청구액 기준'
    };

    return merged;
  }

  function normalizeDataset(raw, allowEc2Graviton = false, excludeOptimized = false) {
    if (!raw) return window.STUDIO_DEMO_STATE;

    const meta = raw.metadata || {};
    const accountId = meta.accountId || 'Unknown';
    const region = meta.region || 'ap-northeast-2';
    const primaryRegion = String(region).split(',')[0].trim() || 'ap-northeast-2';
    const regPricing = raw.regionalPricing || getRegionalPricing(primaryRegion);

    const ec2List = raw.ec2 || raw.instanceRecommendations || [];
    const ebsList = raw.ebs || raw.volumeRecommendations || [];
    const rdsList = raw.rds || raw.rdsDBRecommendations || [];
    const ecsList = raw.ecs || raw.ecsServiceRecommendations || [];
    const lambdaList = raw.lambda || raw.lambdaFunctionRecommendations || [];
    const idleList = raw.idle || raw.idleRecommendations || [];

    let items = [];

    // 1. EC2
    for (const rec of ec2List) {
      const arn = rec.instanceArn || '';
      const resId = arn.includes('/') ? arn.split('/').pop() : arn;
      const tags = rec.tags || [];
      const name = rec.instanceName || extractTag(tags, 'Name', resId);
      const currentCfg = rec.currentInstanceType || '-';
      const finding = normalizeFinding(rec.finding || 'Optimized');
      const reasons = rec.findingReasonCodes || [];
      const curIsGraviton = isGraviton(currentCfg, []);

      const allOptions = rec.recommendationOptions || [];
      const filteredOptions = (allowEc2Graviton || curIsGraviton)
        ? allOptions
        : allOptions.filter(o => !isGraviton(o.instanceType || '', o.platformDifferences || []));

      const bestOpt = filteredOptions[0] || {};
      const recCfg = bestOpt.instanceType || currentCfg;
      const platformDiffs = bestOpt.platformDifferences || [];
      const isGravitonRec = (!curIsGraviton) && isGraviton(recCfg, platformDiffs) && (recCfg !== currentCfg);

      const savObj = bestOpt.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      if (finding === 'Optimized' || recCfg === currentCfg) {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const cpuMax = extractMetric(rec.utilizationMetrics, 'CPU');
      const memMax = extractMetric(rec.utilizationMetrics, 'MEMORY');
      const projCpu = extractMetric(bestOpt.projectedUtilizationMetrics, 'CPU');
      const projMem = extractMetric(bestOpt.projectedUtilizationMetrics, 'MEMORY');

      const curFam = currentCfg.includes('.') ? currentCfg.split('.')[0] : currentCfg;
      const recFam = recCfg.includes('.') ? recCfg.split('.')[0] : recCfg;
      let compWarn = null;
      if (isGravitonRec) {
        compWarn = '⚠️ [Graviton ARM64 & RI/SP 주의] OS 이미지(AMI)/컨테이너 ARM64 호환성 사전 검증이 필수이며, 기존 x86 Standard RI(예약 인스턴스) 적용 시 패밀리 변경으로 할인 혜택이 해제될 수 있습니다.';
      } else if (finding === 'Overprovisioned' && recCfg !== currentCfg) {
        if (curFam !== recFam) {
          compWarn = `💡 [약정(RI/SP) 확인] 패밀리 변경(${curFam} → ${recFam}) 시 Standard RI 할인이 미적용될 수 있습니다. Compute Savings Plans 또는 Convertible RI 여부를 확인하세요.`;
        } else {
          compWarn = '💡 [약정(RI/SP) 확인] 인스턴스 크기 축소 시 활성 EC2 RI(Size-Flexible 여부) 및 Savings Plans 약정 사용률을 함께 점검하세요.';
        }
      }

      let altOpt = (filteredOptions.length > 1) ? filteredOptions[1].instanceType : null;
      if (altOpt === recCfg || finding === 'Optimized') altOpt = null;

      let guidance = '✅ 현재 스펙 적정 상태 (추가 리사이징 불필요)';
      if (finding === 'Overprovisioned' && recCfg !== currentCfg) {
        guidance = `${currentCfg} → ${recCfg} 리사이징 권고 (${isGravitonRec ? 'Graviton ARM64 전환 — 호환성 검증 필요' : '동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능'})`;
      } else if (finding === 'Underprovisioned') {
        guidance = `성능 병목 위험(CPU ${cpuMax || 0}% / Mem ${memMax || 0}%): ${recCfg}로 스케일업 권고`;
      }

      items.push({
        id: resId, arn, name, category: 'EC2', serviceLabel: 'Amazon EC2',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', '-'),
        finding, reasonCodes: reasons, currentConfig: currentCfg, recommendedConfig: recCfg,
        alternativeConfig: altOpt, isGravitonRecommendation: isGravitonRec,
        compatibilityWarning: compWarn,
        migrationEffort: bestOpt.migrationEffort || (isGravitonRec ? 'Medium' : 'VeryLow'),
        performanceRisk: rec.currentPerformanceRisk || 'Low',
        platformDifferences: platformDiffs,
        utilizationSummary: `CPU Max ${cpuMax || 0}% / Mem Max ${memMax || 0}%`,
        projectedSummary: (projCpu && finding !== 'Optimized') ? `CPU ${projCpu}% / Mem ${projMem || '-'}%` : '현재 적정 사양 유지',
        cpuMax, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: guidance,
        tags: formatTags(tags)
      });
    }

    // 2. EBS
    for (const rec of ebsList) {
      const arn = rec.volumeArn || '';
      const resId = arn.includes('/') ? arn.split('/').pop() : arn;
      const tags = rec.tags || [];
      const name = extractTag(tags, 'Name', resId);
      const cur = rec.currentConfiguration || {};
      const curType = cur.volumeType || 'gp2';
      const curSize = Number(cur.volumeSize || 0);
      const curIops = Number(cur.volumeBaselineIOPS || 0);
      const curTp = Number(cur.volumeBaselineThroughput || 0);
      const curStr = curTp > 0
        ? `${curType} (${curSize}GB, ${curIops} IOPS, ${curTp} MB/s)`
        : `${curType} (${curSize}GB, ${curIops} IOPS)`;

      const opts = rec.volumeRecommendationOptions || [];
      const best = opts[0] || {};
      const optCfg = best.configuration || {};
      const recType = optCfg.volumeType || '-';
      const recSize = Number(optCfg.volumeSize || 0);
      const recIops = Number(optCfg.volumeBaselineIOPS || 0);
      const recTp = Number(optCfg.volumeBaselineThroughput || 0);
      const recStr = optCfg.volumeType
        ? (recTp > 0
          ? `${recType} (${recSize}GB, ${recIops} IOPS, ${recTp} MB/s)`
          : `${recType} (${recSize}GB, ${recIops} IOPS)`)
        : curStr;
      const sameType = (curType === recType);

      const savObj = best.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      const findingEbs = normalizeFinding(rec.finding || 'NotOptimized');
      if (findingEbs === 'Optimized' || recStr === curStr) {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const metricsEbs = rec.utilizationMetrics || [];
      const rOps = extractMetric(metricsEbs, 'VolumeReadOps');
      const wOps = extractMetric(metricsEbs, 'VolumeWriteOps');
      const rBytes = extractMetric(metricsEbs, 'VolumeReadBytes');
      const wBytes = extractMetric(metricsEbs, 'VolumeWriteBytes');

      const rOpsVal = Math.round((Number(rOps) || 0) * 10) / 10;
      const wOpsVal = Math.round((Number(wOps) || 0) * 10) / 10;
      const peakOps = Math.max(rOpsVal, wOpsVal);
      const iopsPct = curIops > 0 ? Math.round((peakOps / curIops) * 1000) / 10 : null;

      const hasTp = (rBytes !== null && rBytes !== undefined) || (wBytes !== null && wBytes !== undefined);
      const rMb = hasTp ? Math.round(((Number(rBytes) || 0) / (1024 * 1024)) * 10) / 10 : null;
      const wMb = hasTp ? Math.round(((Number(wBytes) || 0) / (1024 * 1024)) * 10) / 10 : null;
      const peakTp = hasTp ? Math.max(rMb || 0, wMb || 0) : null;
      const tpPct = (hasTp && curTp > 0) ? Math.round((peakTp / curTp) * 1000) / 10 : null;

      const utilParts = [
        iopsPct !== null
          ? `IOPS 피크: R ${rOpsVal.toLocaleString()} / W ${wOpsVal.toLocaleString()} (최대 ${peakOps.toLocaleString()} / ${curIops.toLocaleString()}, ${iopsPct}%)`
          : `Read ${rOpsVal} IOPS / Write ${wOpsVal} IOPS`
      ];
      if (hasTp) {
        utilParts.push(
          tpPct !== null
            ? `Throughput 피크: R ${rMb.toLocaleString()} / W ${wMb.toLocaleString()} MB/s (최대 ${peakTp.toLocaleString()} / ${curTp.toLocaleString()}, ${tpPct}%)`
            : `Throughput 피크: R ${rMb} / W ${wMb} MB/s`
        );
      }
      const utilSummary = utilParts.join(' · ');

      const ebsMetrics = {
        readOps: rOpsVal,
        writeOps: wOpsVal,
        peakOps,
        baselineIops: curIops,
        iopsPct,
        readThroughputMBs: rMb,
        writeThroughputMBs: wMb,
        peakThroughputMBs: peakTp,
        baselineThroughputMBs: curTp,
        throughputPct: tpPct,
        hasThroughput: hasTp
      };

      const curVolSize = Number(cur.volumeSize || 0);
      const curBaseIops = Number(cur.volumeBaselineIOPS || 0);
      const recBaseIops = Number(optCfg.volumeBaselineIOPS || 3000);
      let ebsWarn = null;
      if (cur.volumeType === 'gp2' && optCfg.volumeType === 'gp3' && (curVolSize > 1000 || curBaseIops > recBaseIops)) {
        ebsWarn = `⚠️ [대용량 gp2 → gp3 Baseline IOPS 하락 주의] 1TB 초과 gp2(${curVolSize}GB, 기본 ${curBaseIops} IOPS / 250MB/s)를 기본 gp3(${recBaseIops} IOPS / 125MB/s)로 단순 전환하면 IOPS·처리량이 낮아집니다. 피크 IOPS를 확인하고 필요시 gp3 추가 IOPS/Throughput을 프로비저닝하세요.`;
      }

      items.push({
        id: resId, arn, name, category: 'EBS', serviceLabel: 'Amazon EBS',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Storage'),
        finding: findingEbs, reasonCodes: ['EBSVolumeTypeOptimization'],
        currentConfig: curStr, recommendedConfig: recStr, alternativeConfig: null,
        isGravitonRecommendation: false,
        compatibilityWarning: ebsWarn,
        migrationEffort: 'VeryLow', performanceRisk: rec.currentPerformanceRisk || 'VeryLow',
        platformDifferences: [],
        utilizationSummary: utilSummary,
        ebsMetrics,
        projectedSummary: (findingEbs === 'Optimized') ? '현재 적정 볼륨 유지' : (sameType ? '동일 타입 IOPS/Throughput 성능 조정 (무중단)' : 'gp3 전환 (무중단 ModifyVolume 가능)'),
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: (findingEbs === 'Optimized') ? '✅ 현재 볼륨 스펙 적정 상태 유지' : (sameType ? `AWS ModifyVolume API로 무중단 ${curType} IOPS/Throughput 미세 조정 검토` : `AWS ModifyVolume API로 무중단 ${curType} → ${recType} 볼륨 전환`),
        tags: formatTags(tags)
      });
    }

    // 3. RDS
    for (const rec of rdsList) {
      const arn = rec.resourceArn || '';
      const resId = arn.includes(':') ? arn.split(':').pop() : arn;
      const tags = rec.tags || [];
      const engine = `${rec.engine || 'rds'} ${rec.engineVersion || ''}`.trim();
      const curCls = rec.currentDBInstanceClass || '-';
      const curStg = rec.currentStorageConfiguration || {};
      let curStr = `${curCls} (${engine})`;
      if (curStg.storageType) curStr += ` + ${curStg.storageType} ${curStg.allocatedStorage}GB`;

      const instOpts = rec.instanceRecommendationOptions || [];
      const stgOpts = rec.storageRecommendationOptions || [];
      const bestInst = instOpts[0] || {};
      const bestStg = stgOpts[0] || {};

      const recCls = bestInst.dbInstanceClass || curCls;
      let recStr = `${recCls} (${engine})`;
      if (bestStg.storageConfiguration) {
        const sc = bestStg.storageConfiguration;
        recStr += ` + ${sc.storageType} ${sc.allocatedStorage}GB`;
      }

      const instSav = parseFloat((bestInst.savingsOpportunity || {}).estimatedMonthlySavings?.value || 0.0);
      const stgSav = parseFloat((bestStg.savingsOpportunity || {}).estimatedMonthlySavings?.value || 0.0);
      let monthlySav = instSav + stgSav;
      let instPct = parseFloat((bestInst.savingsOpportunity || {}).savingsOpportunityPercentage || 0.0);

      const cpuMax = extractMetric(rec.utilizationMetrics, 'CPU');
      const memMax = extractMetric(rec.utilizationMetrics, 'Memory');
      const finding = normalizeFinding(rec.instanceFinding || rec.storageFinding || 'Optimized');
      const reasons = (rec.instanceFindingReasonCodes || []).concat(rec.storageFindingReasonCodes || []);

      const hasNewEngine = reasons.includes('NewEngineVersionAvailable');
      const hasNewGenCls = reasons.includes('NewGenerationDBInstanceClassAvailable') && recCls !== curCls;

      if (finding === 'Optimized' && monthlySav <= 0) {
        monthlySav = 0.0;
        instPct = 0.0;
        if (hasNewEngine) recStr = `${recCls} (${engine} → 최신 엔진 버전 업데이트 권고)`;
        else if (hasNewGenCls) recStr = `${recCls} (최신 세대 클래스 전환 가능 · 동일 요금 고성능)`;
      }

      let projTxt = `Instance $${Math.round(instSav)} + Storage $${Math.round(stgSav)} 절감`;
      let guideTxt = `정기 점검 윈도우에 ${curCls} → ${recCls} 클래스 변경 및 스토리지 gp3 전환 권고`;
      if (finding === 'Optimized' && monthlySav <= 0) {
        if (hasNewEngine) {
          projTxt = 'AWS Compute Optimizer 감지: 신규 DB 엔진 버전 업데이트 가능';
          guideTxt = `현재 스펙(${curCls})은 적정이나 신규 DB 엔진 버전이 출시되어 정기 점검 시 엔진 업데이트 권장`;
        } else if (hasNewGenCls) {
          projTxt = `신규 세대 인스턴스(${curCls} → ${recCls}) 전환으로 가격 대비 성능 향상 가능`;
          guideTxt = `현재 스펙 적정 유지 가능 (선택 사항: 차세대 ${recCls} 클래스로 업그레이드 가능)`;
        } else {
          projTxt = '현재 적정 DB 스펙 유지';
          guideTxt = '✅ 현재 DB 인스턴스/클러스터 스펙 적정 상태 유지';
        }
      }

      let rdsWarn = null;
      if (recCls !== curCls && monthlySav > 0) {
        rdsWarn = `💡 [RDS 예약 인스턴스(RI) 확인] ${curCls} → ${recCls} 클래스 변경 전 활성 RDS RI 약정 적용 여부를 확인하세요. (패밀리 변경 시 RI 할인이 해제될 수 있음)`;
      }

      items.push({
        id: resId, arn, name: resId, category: 'RDS', serviceLabel: 'Amazon RDS / Aurora',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Database'),
        finding, reasonCodes: reasons, currentConfig: curStr, recommendedConfig: recStr,
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: rdsWarn,
        migrationEffort: 'Low', performanceRisk: 'Low',
        platformDifferences: (recCls.includes('g.') && !curCls.includes('g.')) ? ['GravitonDB'] : [],
        utilizationSummary: `CPU Max ${cpuMax || 0}% / FreeableMem ${memMax || 0}%`,
        projectedSummary: projTxt,
        cpuMax, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(instPct * 10) / 10,
        actionGuidance: guideTxt,
        tags: formatTags(tags)
      });
    }

    // 4. ECS
    for (const rec of ecsList) {
      const arn = rec.serviceArn || '';
      const resId = arn.includes('/') ? arn.split('/').pop() : arn;
      const tags = rec.tags || [];
      const cur = rec.currentServiceConfiguration || {};
      const curStr = `${cur.cpu || 0} CPU / ${cur.memory || 0} MB`;

      const opts = rec.serviceRecommendationOptions || [];
      const best = opts[0] || {};
      const recStr = `${best.cpu || cur.cpu || 0} CPU / ${best.memory || cur.memory || 0} MB`;

      const savObj = best.SavingsOpportunity || best.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      const findingEcs = normalizeFinding(rec.finding || 'Overprovisioned');
      if (findingEcs === 'Optimized' || recStr === curStr) {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const cpuMax = extractMetric(rec.utilizationMetrics, 'CPU');
      const memMax = extractMetric(rec.utilizationMetrics, 'Memory');

      items.push({
        id: resId, arn, name: resId, category: 'ECS', serviceLabel: 'Amazon ECS (Fargate)',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Container'),
        finding: findingEcs, reasonCodes: rec.findingReasonCodes || [],
        currentConfig: curStr, recommendedConfig: recStr, alternativeConfig: null,
        isGravitonRecommendation: false,
        migrationEffort: 'VeryLow', performanceRisk: 'VeryLow',
        platformDifferences: [],
        utilizationSummary: `CPU Max ${cpuMax || 0}% / Mem Max ${memMax || 0}%`,
        projectedSummary: (findingEcs === 'Optimized') ? '현재 적정 사양 유지' : 'Task Definition 리비전 업데이트',
        cpuMax, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: (findingEcs === 'Optimized') ? '✅ 현재 Task 스펙 적정 상태 유지' : `ECS Task Definition 스펙을 ${recStr}로 조정 후 롤링 배포`,
        tags: formatTags(tags)
      });
    }

    // 5. Lambda
    for (const rec of lambdaList) {
      const arn = rec.functionArn || '';
      const resId = arn.includes(':function:') ? arn.split(':function:').pop() : arn;
      const tags = rec.tags || [];
      const cur = rec.currentConfiguration || {};
      const curMem = rec.currentMemorySize || cur.memorySize || 0;
      const curTimeout = cur.timeout;
      const curStr = curTimeout ? `${curMem} MB (Timeout ${curTimeout}s)` : `${curMem} MB`;

      const opts = rec.memorySizeRecommendationOptions || [];
      const best = opts[0] || {};
      const recMem = best.memorySize || curMem;
      const recStr = `${recMem} MB`;

      const savObj = best.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      const findingLam = normalizeFinding(rec.finding || 'NotOptimized');
      if (findingLam === 'Optimized') {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const durAvg = extractMetric(rec.utilizationMetrics, 'Duration');
      const memMax = extractMetric(rec.utilizationMetrics, 'Memory');

      let lamGuide = `✅ 현재 Lambda 메모리 설정(${curMem}MB) 적정 유지`;
      if (findingLam !== 'Optimized' && recMem !== curMem) {
        lamGuide = (Number(recMem) < Number(curMem))
          ? `Lambda 메모리 설정을 ${curMem}MB → ${recMem}MB로 하향 조정`
          : `Lambda 메모리 설정을 ${curMem}MB → ${recMem}MB로 상향 조정 (실행 시간 단축)`;
      }

      items.push({
        id: resId, arn, name: resId.replace(':$LATEST', ''), category: 'Lambda', serviceLabel: 'AWS Lambda',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Serverless'),
        finding: findingLam, reasonCodes: rec.findingReasonCodes || [],
        currentConfig: curStr, recommendedConfig: recStr, alternativeConfig: null,
        isGravitonRecommendation: false,
        migrationEffort: 'VeryLow', performanceRisk: 'VeryLow',
        platformDifferences: [],
        utilizationSummary: `Max Mem ${memMax || 0} MB / Avg Duration ${durAvg || 0} ms`,
        projectedSummary: `최근 14일 호출 ${rec.numberOfInvocations || 0}회 기준`,
        cpuMax: null, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: lamGuide,
        tags: formatTags(tags)
      });
    }

    // 6. Idle
    for (const rec of idleList) {
      const arn = rec.resourceArn || '';
      const resId = rec.resourceId || (arn.includes('/') ? arn.split('/').pop() : arn);
      const tags = rec.tags || [];
      const name = extractTag(tags, 'Name', resId);
      const rtype = rec.resourceType || 'IdleResource';
      const finding = rec.finding || 'Idle';

      const savObj = rec.savingsOpportunity || {};
      const monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      const savPct = parseFloat(savObj.savingsOpportunityPercentage || 100.0);

      items.push({
        id: resId, arn, name, category: 'Idle', serviceLabel: `Idle (${rtype})`,
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Staging'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Unused'),
        finding, reasonCodes: [finding, rtype],
        currentConfig: `${rtype} (Active Billing)`,
        recommendedConfig: 'Stop / Snapshot 후 Terminate',
        alternativeConfig: null, isGravitonRecommendation: false, migrationEffort: 'VeryLow', performanceRisk: 'VeryLow',
        platformDifferences: [],
        utilizationSummary: rec.findingDescription || '14일간 활성 트래픽/연결 없음',
        projectedSummary: '즉시 비용 100% 제거 가능',
        cpuMax: extractMetric(rec.utilizationMetrics, 'CPU'), memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: `유휴 리소스(${rtype}): 최종 스냅샷/백업 생성 후 중지 또는 삭제 권고`,
        tags: formatTags(tags)
      });
    }

    // 7. Extended Support (EKS & RDS)
    const extList = Array.from(raw.extendedSupport || []);
    const existingEks = new Set(extList.filter(r => r.serviceType === 'EKS').map(r => r.resourceName || r.resourceId));

    const discoveredK8s = [];
    for (const list of [raw.ebs || [], raw.ec2 || []]) {
      for (const resObj of list) {
        for (const t of (resObj.tags || [])) {
          const tk = String(t.key || t.Key || '');
          const tv = String(t.value || t.Value || '');
          if (tk === 'KubernetesCluster' && tv && !discoveredK8s.includes(tv)) discoveredK8s.push(tv);
          else if (tk.startsWith('kubernetes.io/cluster/') && tk.split('/').pop()) {
            const cn = tk.split('/').pop();
            if (!discoveredK8s.includes(cn)) discoveredK8s.push(cn);
          }
        }
      }
    }

    for (const cn of discoveredK8s) {
      if (!existingEks.has(cn)) {
        extList.push({
          resourceArn: `arn:aws:eks:${primaryRegion}:${accountId}:cluster/${cn}`,
          resourceId: `eks-cluster/${cn}`,
          resourceName: cn,
          serviceType: 'EKS',
          engineOrPlatform: 'Amazon EKS Kubernetes',
          currentVersion: '1.31',
          recommendedVersion: 'EKS v1.32 / v1.33+ 최신 버전',
          finding: 'ExtendedSupport',
          statusDetail: 'EKS Kubernetes v1.31 사용 중 (표준 지원 종료 · Extended Support 시간당 $0.50 추가 과금 대상)',
          monthlySurchargeUsd: 365.00,
          savingsPercentage: 83.3,
          environment: 'Production',
          owner: 'Platform / DevOps',
          actionGuidance: `EKS 클러스터(${cn})를 최신 Kubernetes 버전(v1.32/v1.33+)으로 인플레이스 업데이트하여 Extended Support 추가 과금(월 $365) 제거 및 최신 보안 패치 유지`
        });
      }
    }

    for (const rec of extList) {
      const resId = rec.resourceId || '';
      const name = rec.resourceName || resId;
      const stype = rec.serviceType || 'EKS';
      const curVer = rec.currentVersion || '-';
      const recVer = rec.recommendedVersion || 'Latest Standard';
      const engineLabel = rec.engineOrPlatform || stype;
      const monthlySav = parseFloat(rec.monthlySurchargeUsd || 0.0);
      const savPct = parseFloat(rec.savingsPercentage || 100.0);
      const extArn = rec.resourceArn || resId;

      items.push({
        id: resId, arn: extArn, name, category: 'ExtendedSupport',
        serviceLabel: `Extended Support (${stype})`,
        accountId,
        region: extractRegionFromArn(extArn, primaryRegion),
        environment: rec.environment || 'Production', owner: rec.owner || '-',
        serviceTag: stype, finding: 'ExtendedSupport', reasonCodes: ['VersionEndOfStandardSupport'],
        currentConfig: `${engineLabel} (v${curVer})`,
        recommendedConfig: `${recVer} 업데이트`,
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: null,
        migrationEffort: 'Medium', performanceRisk: 'Low', platformDifferences: [],
        utilizationSummary: rec.statusDetail || '표준 지원 종료로 인한 Extended Support 추가 과금 발생 중',
        projectedSummary: `최신 버전 업데이트 시 추가 과금 월 $${monthlySav.toFixed(2)} 즉시 제거`,
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: rec.actionGuidance || `${curVer} → ${recVer} 버전 업데이트로 Extended Support 요금 제거`,
        tags: {}
      });
    }

    // 8. Network Audit
    const netAudit = raw.networkAudit || {};
    const netSummary = netAudit.summary || {
      totalEipCount: 0, unattachedEipCount: 0, totalAlbCount: 0, idleOrNoTargetAlbCount: 0,
      totalNatGwCount: 0, idleOrRedundantNatGwCount: 0, missingS3EndpointVpcCount: 0
    };
    const regLabel = regPricing.regionLabel || primaryRegion;
    const natHr = regPricing.natHourlyUsd || 0.059;
    const natGb = regPricing.natPerGbUsd || 0.059;
    const natMo = regPricing.natMonthlyFixedUsd || 43.07;
    const albHr = regPricing.albHourlyUsd || 0.0243;
    const albMo = regPricing.albMonthlyFixedUsd || 21.39;
    const eipHr = regPricing.eipHourlyUsd || 0.005;
    const eipMo = regPricing.eipMonthlyUsd || 3.65;

    for (const rec of (netAudit.items || [])) {
      const resId = rec.resourceId || '';
      const name = rec.resourceName || resId;
      const subType = rec.subType || 'Network';
      let finding = normalizeFinding(rec.finding || 'Unattached');
      let monthlySav = parseFloat(rec.monthlySavingsUsd || 0.0);
      let utilStr = rec.utilizationDetail || '-';
      let projStr = '-';

      if (subType === 'UnusedEIP') {
        monthlySav = eipMo;
        utilStr = `연결된 인스턴스/ENI 없음 — ${regLabel} 단가($${eipHr}/hr × 730h = $${eipMo}/월) 유휴 과금 중`;
        projStr = `전체 EIP ${netSummary.totalEipCount || 0}개 중 미사용 ${netSummary.unattachedEipCount || 0}개`;
      } else if (subType === 'IdleALB') {
        monthlySav = albMo;
        utilStr = `전체 ALB ${netSummary.totalAlbCount || 0}개 중 활성 타겟 0개 — ${regLabel} 단가(($${albHr}+$${eipHr})/hr × 730h = $${albMo}/월)`;
        projStr = `전체 ALB ${netSummary.totalAlbCount || 0}개 중 최적화 대상 ${netSummary.idleOrNoTargetAlbCount || 0}개`;
      } else if (subType === 'IdleNATGW') {
        if (finding === 'Overprovisioned' || finding === 'NotOptimized') finding = 'NotOptimized';
        monthlySav = natMo;
        utilStr = (finding === 'NotOptimized')
          ? `전체 NAT GW ${netSummary.totalNatGwCount || 0}개 점검: ${regLabel} 기준 단가($${natHr}/hr · $${natGb}/GB × 730 = $${natMo}/월)`
          : `14일간 트래픽 0 Byte 유휴 NAT GW: ${regLabel} 고정비($${natHr}/hr × 730h = $${natMo}/월)`;
        projStr = `${regLabel} 리전 산식 적용 ($${natGb}/GB · $${natHr}/hr × 730 = $${natMo}/월)`;
      }

      let netWarn = null;
      if (subType === 'IdleNATGW') {
        netWarn = '⚠️ [Cross-AZ 데이터 전송비 & 고가용성(HA) 주의] 운영(Production) 환경에서 가용영역(AZ)별 NAT Gateway를 단일 AZ로 통폐합하면 AZ 장애 시 단일장애점(SPOF)이 되며 Cross-AZ 데이터 전송비($0.01/GB)가 발생할 수 있습니다. 운영 환경은 무료 S3/DynamoDB Gateway VPC Endpoint만 우선 적용하고, 단일 NAT 통합은 비운영(Dev/Staging) 환경에만 적용하세요.';
      }

      items.push({
        id: resId, arn: resId, name, category: 'Network', serviceLabel: 'EIP / ALB / NAT 점검',
        accountId,
        region: extractRegionFromArn(resId, primaryRegion),
        environment: rec.environment || 'Production', owner: rec.owner || '-',
        serviceTag: subType, finding, reasonCodes: [subType],
        currentConfig: rec.currentConfig || '-',
        recommendedConfig: rec.recommendedConfig || '무료 S3/DynamoDB Gateway VPC Endpoint 생성 및 비운영 NAT 통합',
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: netWarn,
        migrationEffort: (subType === 'UnusedEIP' || finding === 'NotOptimized') ? 'VeryLow' : 'Low',
        performanceRisk: 'VeryLow', platformDifferences: [],
        utilizationSummary: utilStr, projectedSummary: projStr,
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: (finding === 'Unattached' || finding === 'Idle') ? 100.0 : 75.0,
        actionGuidance: (subType === 'IdleNATGW')
          ? `[${regLabel}] 무료 S3/DynamoDB Gateway VPC Endpoint 생성($${natGb}/GB 우회) 및 비운영 NAT 통합($${natHr}/hr × 730h = $${natMo}/월)`
          : (rec.actionGuidance || '미사용 네트워크 리소스 정리'),
        tags: {}
      });
    }

    // 9. Storage & Log Lifecycle Audit
    const stgAudit = raw.storageLifecycleAudit || {};
    const stgSummary = stgAudit.summary || {
      agedEbsSnapshotCount: 0, agedEbsSnapshotTotalGb: 0, agedRdsSnapshotCount: 0, agedRdsSnapshotTotalGb: 0,
      neverExpireLogGroupCount: 0, neverExpireLogTotalGb: 0, s3NoLifecycleBucketCount: 0
    };
    const ebsSnapRate = regPricing.ebsSnapPerGbUsd || 0.05;
    const cwLogRate = regPricing.cwLogsPerGbUsd || 0.03;

    for (const rec of (stgAudit.items || [])) {
      const resId = rec.resourceId || '';
      const name = rec.resourceName || resId;
      const subType = rec.subType || 'StorageLifecycle';
      const finding = rec.finding || 'NotOptimized';
      let monthlySav = parseFloat(rec.monthlySavingsUsd || 0.0);
      const savPct = parseFloat(rec.savingsPercentage || 100.0);
      let utilDetail = rec.utilizationDetail || '-';

      if (subType === 'AgedEBSSnapshot' && (stgSummary.agedEbsSnapshotTotalGb || 0) > 0) {
        const totGb = stgSummary.agedEbsSnapshotTotalGb;
        monthlySav = Math.round(totGb * ebsSnapRate * 100) / 100;
        utilDetail = `90일+ 장기 방치 스냅샷 (${totGb} GB × ${regLabel} 단가 $${ebsSnapRate}/GB-월 = $${monthlySav.toFixed(2)}/월)`;
      } else if (subType === 'CloudWatchLogsNoRetention' && (stgSummary.neverExpireLogTotalGb || 0) > 0) {
        const totLogGb = stgSummary.neverExpireLogTotalGb;
        monthlySav = Math.round(Math.max(totLogGb * cwLogRate, 5.0) * 100) / 100;
        utilDetail = `만료 미설정 로그 (${totLogGb} GB × ${regLabel} 단가 $${cwLogRate}/GB-월)`;
      }

      let stgWarn = null;
      if (subType === 'AgedEBSSnapshot') {
        const archiveRate = Math.round(ebsSnapRate * 0.25 * 10000) / 10000;
        stgWarn = `💡 [컴플라이언스 장기 보관 대안] 규정상 삭제가 불가한 90일+ 스냅샷은 'EBS Snapshot Archive' 티어로 전환 시 스토리지 단가를 최대 75%($${ebsSnapRate} → $${archiveRate}/GB-월, 최소 90일 보관) 절감할 수 있습니다.`;
      }

      items.push({
        id: resId, arn: resId, name, category: 'StorageLifecycle', serviceLabel: '스냅샷 / 로그 / S3 수명주기',
        accountId,
        region: extractRegionFromArn(resId, primaryRegion),
        environment: rec.environment || 'Production', owner: rec.owner || '-',
        serviceTag: subType, finding, reasonCodes: [subType],
        currentConfig: rec.currentConfig || '-',
        recommendedConfig: rec.recommendedConfig || '수명주기(Lifecycle) 정책 적용',
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: stgWarn,
        migrationEffort: 'VeryLow', performanceRisk: 'VeryLow', platformDifferences: [],
        utilizationSummary: utilDetail, projectedSummary: `${regLabel} 리전 스토리지 단가 기준 산출`,
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: rec.actionGuidance || '수명주기 정책 설정 및 노후 백업 정리',
        detailItems: Array.isArray(rec.detailItems) ? rec.detailItems : [],
        tags: {}
      });
    }

    // Sort items by monthly savings descending
    items.sort((a, b) => (b.monthlySavingsUsd || 0) - (a.monthlySavingsUsd || 0));
    const totalAnalyzedCount = items.length;
    if (excludeOptimized) {
      items = items.filter(i => i.finding !== 'Optimized');
    }

    const totalMonthlySavings = Math.round(items.reduce((acc, i) => acc + (i.monthlySavingsUsd || 0), 0) * 100) / 100;
    const totalAnnualSavings = Math.round(totalMonthlySavings * 12 * 100) / 100;

    const rawByCategory = {};
    for (const cat of ['EC2', 'RDS', 'ExtendedSupport', 'EBS', 'Idle', 'StorageLifecycle', 'ECS', 'Lambda', 'Network']) {
      const catItems = items.filter(i => i.category === cat);
      const catMonthly = Math.round(catItems.reduce((acc, i) => acc + (i.monthlySavingsUsd || 0), 0) * 100) / 100;
      rawByCategory[cat] = {
        category: cat,
        count: catItems.length,
        optimizableCount: catItems.filter(i => i.monthlySavingsUsd > 0).length,
        monthlySavingsUsd: catMonthly,
        annualSavingsUsd: Math.round(catMonthly * 12 * 100) / 100
      };
    }

    const sortedCats = Object.keys(rawByCategory).sort((a, b) => {
      const ma = rawByCategory[a].monthlySavingsUsd, mb = rawByCategory[b].monthlySavingsUsd;
      if (mb !== ma) return mb - ma;
      const oa = rawByCategory[a].optimizableCount, ob = rawByCategory[b].optimizableCount;
      if (ob !== oa) return ob - oa;
      return rawByCategory[b].count - rawByCategory[a].count;
    });

    const byCategory = {};
    for (const c of sortedCats) byCategory[c] = rawByCategory[c];

    const findingCounts = {
      Overprovisioned: items.filter(i => i.finding === 'Overprovisioned').length,
      NotOptimized: items.filter(i => i.finding === 'NotOptimized').length,
      ExtendedSupport: items.filter(i => i.finding === 'ExtendedSupport').length,
      Idle: items.filter(i => i.category === 'Idle' || i.finding === 'Idle' || i.finding === 'Unattached').length,
      Underprovisioned: items.filter(i => i.finding === 'Underprovisioned').length,
      Optimized: items.filter(i => i.finding === 'Optimized').length
    };

    const quickWins = items.filter(i => i.monthlySavingsUsd > 0 && (i.migrationEffort === 'VeryLow' || i.migrationEffort === 'Low'));
    const archMigrations = items.filter(i => i.monthlySavingsUsd > 0 && i.migrationEffort !== 'VeryLow' && i.migrationEffort !== 'Low');
    const perfRisks = items.filter(i => i.finding === 'Underprovisioned' || i.performanceRisk === 'High' || i.performanceRisk === 'Medium');

    const extMonthly = (byCategory.ExtendedSupport || {}).monthlySavingsUsd || 0.0;
    const extCount = (byCategory.ExtendedSupport || {}).optimizableCount || 0;
    const stgMonthly = (byCategory.StorageLifecycle || {}).monthlySavingsUsd || 0.0;

    const ceData = raw.costExplorer || {};
    const lastMonthBill = parseFloat(ceData.lastMonthTotalUsd || 0.0);
    const savingsVsBillPct = (lastMonthBill > 0) ? Math.round((totalMonthlySavings / lastMonthBill) * 1000) / 10 : null;

    const coStatus = meta.computeOptimizerStatus || 'Active';
    const coNote = meta.computeOptimizerNote || (
      coStatus === 'Active'
        ? 'Compute Optimizer 정상 활성화됨 (최근 14일 CloudWatch 메트릭 수집 중)'
        : '⚠️ 현재 계정에 AWS Compute Optimizer가 미가입(Opt-out) 상태입니다. 콘솔 또는 CLI(`aws compute-optimizer update-enrollment-status --status Active`)로 활성화한 뒤 14일 후 재진단하면 정밀 라이트사이징 추천을 받을 수 있습니다. (현재는 기본 AWS API 기반 즉시 진단 결과만 표시됩니다.)'
    );

    const fxInfo = raw.exchangeRateInfo || {
      rate: 1384.50,
      source: 'AWS Invoice 기준환율',
      mode: 'aws_invoice',
      invoiceId: null,
      billingPeriod: null
    };

    return {
      metadata: {
        accountId,
        accountAlias: meta.accountAlias || 'aws-workload-account',
        region,
        collectedAt: meta.collectedAt || new Date().toISOString(),
        sourceMode: meta.sourceMode || 'demo',
        lookBackPeriodInDays: meta.lookBackPeriodInDays || 14,
        allowEc2Graviton,
        excludeOptimized,
        computeOptimizerStatus: coStatus,
        computeOptimizerNote: coNote
      },
      exchangeRateInfo: fxInfo,
      costExplorer: {
        lastMonthTotalUsd: lastMonthBill,
        savingsVsBillPercentage: savingsVsBillPct,
        savingsPlansCoveragePct: ceData.savingsPlansCoveragePct,
        riCoveragePct: ceData.riCoveragePct,
        billingPeriod: ceData.billingPeriod || '최근 30일 청구액 기준'
      },
      kpis: {
        totalResourcesAnalyzed: totalAnalyzedCount,
        optimizableResourcesCount: items.filter(i => i.monthlySavingsUsd > 0).length,
        performanceRiskCount: perfRisks.length,
        totalMonthlySavingsUsd: totalMonthlySavings,
        totalAnnualSavingsUsd: totalAnnualSavings,
        quickWinMonthlySavingsUsd: Math.round(quickWins.reduce((acc, i) => acc + (i.monthlySavingsUsd || 0), 0) * 100) / 100,
        extendedSupportCount: extCount,
        extendedSupportMonthlyUsd: extMonthly,
        storageLifecycleMonthlyUsd: stgMonthly,
        totalEipCount: netSummary.totalEipCount || 0,
        unattachedEipCount: netSummary.unattachedEipCount || 0,
        totalAlbCount: netSummary.totalAlbCount || 0,
        idleOrNoTargetAlbCount: netSummary.idleOrNoTargetAlbCount || 0,
        totalNatGwCount: netSummary.totalNatGwCount || 0,
        idleOrRedundantNatGwCount: netSummary.idleOrRedundantNatGwCount || 0,
        agedSnapshotCount: (stgSummary.agedEbsSnapshotCount || 0) + (stgSummary.agedRdsSnapshotCount || 0),
        agedSnapshotTotalGb: (stgSummary.agedEbsSnapshotTotalGb || 0) + (stgSummary.agedRdsSnapshotTotalGb || 0),
        neverExpireLogGroupCount: stgSummary.neverExpireLogGroupCount || 0,
        s3NoLifecycleBucketCount: stgSummary.s3NoLifecycleBucketCount || 0
      },
      networkSummary: netSummary,
      storageLifecycleSummary: stgSummary,
      byCategory,
      findingDistribution: findingCounts,
      actionPlan: {
        phase1QuickWins: quickWins.slice(0, 12),
        phase2ArchModernization: archMigrations.slice(0, 12),
        phase3PerformanceStabilization: perfRisks.slice(0, 10)
      },
      items
    };
  }

  function exportReportCsv(state, krwRate = 1384.5) {
    if (!state || !state.items) return;
    const items = state.items;
    const rate = Number(krwRate) || 1384.5;
    const headers = [
      'Category', 'Service Label', 'Resource Name', 'Resource ID', 'Account ID', 'Region',
      'Environment', 'Owner', 'Finding', 'Current Config', 'Recommended Config',
      'Utilization Summary', 'Monthly Savings (USD)', 'Monthly Savings (KRW)',
      'Annual Savings (USD)', 'Annual Savings (KRW)', 'Savings (%)',
      'Migration Effort', 'Performance Risk', 'Compatibility / FinOps Warning', 'Action Guidance'
    ];
    const rows = [headers.join(',')];
    const escape = v => {
      let s = String(v ?? '');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    };
    for (const i of items) {
      const mUsd = Number(i.monthlySavingsUsd || 0);
      const aUsd = Number(i.annualSavingsUsd || 0);
      rows.push([
        escape(i.category), escape(i.serviceLabel), escape(i.name), escape(i.id),
        escape(i.accountId), escape(i.region || state.metadata?.region || ''),
        escape(i.environment), escape(i.owner), escape(i.finding),
        escape(i.currentConfig), escape(i.recommendedConfig), escape(i.utilizationSummary),
        mUsd.toFixed(2), Math.round(mUsd * rate),
        aUsd.toFixed(2), Math.round(aUsd * rate),
        i.savingsPercentage || 0,
        escape(i.migrationEffort), escape(i.performanceRisk),
        escape(i.compatibilityWarning || ''), escape(i.actionGuidance)
      ].join(','));
    }
    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AWS_Compute_Optimizer_Report_${(state.metadata?.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function exportReportXlsx(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율') {
    if (!state || !state.items || !window.ExcelJS) {
      return exportReportCsv(state, krwRate);
    }
    const meta = state.metadata || {};
    const kpis = state.kpis || {};
    const items = state.items || [];
    const byCat = state.byCategory || {};
    const ce = state.costExplorer || {};
    const rate = Number(krwRate) || 1384.5;
    const acctSafe = String(meta.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_');

    const wb = new window.ExcelJS.Workbook();
    wb.creator = 'AWS Compute Optimizer FinOps Studio';
    wb.created = new Date();

    const FONT = 'Malgun Gothic';
    const C = {
      navy: 'FF0F172A',
      slate: 'FF1E293B',
      blue: 'FF1D4ED8',
      blueSoft: 'FFEFF6FF',
      orange: 'FFEA580C',
      orangeSoft: 'FFFFF7ED',
      emerald: 'FF047857',
      emeraldSoft: 'FFECFDF5',
      amber: 'FF92400E',
      amberSoft: 'FFFEF3C7',
      rose: 'FFBE123C',
      roseSoft: 'FFFFF1F2',
      purple: 'FF6D28D9',
      purpleSoft: 'FFF5F3FF',
      zebra: 'FFF8FAFC',
      border: 'FFCBD5E1',
      muted: 'FF475569',
      white: 'FFFFFFFF',
      black: 'FF0F172A',
    };
    const thinBorder = {
      top: { style: 'thin', color: { argb: C.border } },
      left: { style: 'thin', color: { argb: C.border } },
      bottom: { style: 'thin', color: { argb: C.border } },
      right: { style: 'thin', color: { argb: C.border } },
    };
    const findingStyle = (finding, cat) => {
      const f = String(finding || '').trim().toUpperCase().replace(/[_-]/g, '');
      if (f === 'UNDERPROVISIONED') return { bg: C.roseSoft, fg: C.rose };
      if (f === 'OVERPROVISIONED') return { bg: C.blueSoft, fg: C.blue };
      if (f === 'NOTOPTIMIZED') return { bg: C.amberSoft, fg: C.amber };
      if (f === 'EXTENDEDSUPPORT') return { bg: C.purpleSoft, fg: C.purple };
      if (cat === 'Idle' || f === 'IDLE' || f === 'UNATTACHED') return { bg: C.orangeSoft, fg: C.orange };
      if (f === 'OPTIMIZED') return { bg: C.emeraldSoft, fg: C.emerald };
      return { bg: C.zebra, fg: C.slate };
    };
    const catLabelMap = {
      EC2: 'EC2 인스턴스', EBS: 'EBS 볼륨', RDS: 'RDS / Aurora',
      ECS: 'ECS (Fargate)', Lambda: 'Lambda 함수', Idle: '유휴 리소스',
      ExtendedSupport: 'Extended Support', Network: '네트워크 (EIP/ALB/NAT)',
      StorageLifecycle: '스토리지·로그 수명주기'
    };
    const cleanText = v => {
      const s = String(v ?? '');
      return s;
    };

    // ─── Sheet 1: Executive Summary ───
    const ws = wb.addWorksheet('1. 경영진 요약', {
      views: [{ showGridLines: false }],
      pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 }
    });
    ws.columns = [
      { width: 28 }, { width: 20 }, { width: 16 }, { width: 20 }, { width: 20 }, { width: 22 }
    ];

    ws.mergeCells('A1:F1');
    const tCell = ws.getCell('A1');
    tCell.value = 'AWS Compute Optimizer 비용 최적화 진단 리포트';
    tCell.font = { name: FONT, size: 18, bold: true, color: { argb: C.white } };
    tCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.navy } };
    tCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    ws.getRow(1).height = 42;

    ws.mergeCells('A2:F2');
    const sCell = ws.getCell('A2');
    sCell.value = `계정: ${meta.accountId || '-'} (${meta.accountAlias || '-'})   |   리전: ${meta.region || '-'}   |   CO 상태: ${meta.computeOptimizerStatus || 'Active'}   |   기준일: ${String(meta.collectedAt || '').slice(0, 10)}   |   환율: 1 USD = ${rate.toLocaleString('ko-KR')}원 (${fxSource})`;
    sCell.font = { name: FONT, size: 9.5, color: { argb: 'FFE2E8F0' } };
    sCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.slate } };
    sCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    ws.getRow(2).height = 24;
    ws.getRow(3).height = 10;

    // 4 Highlight KPI Cards across rows 4-6
    const mUsd = Number(kpis.totalMonthlySavingsUsd || 0);
    const aUsd = Number(kpis.totalAnnualSavingsUsd || 0);
    const qUsd = Number(kpis.quickWinMonthlySavingsUsd || 0);
    const kpiBlocks = [
      { range: ['A', 'B'], label: '예상 월간 총 절감액 (USD / KRW)', main: `$${mUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} /월`, sub: `약 ₩${Math.round(mUsd * rate).toLocaleString('ko-KR')} /월`, bg: C.orangeSoft, fg: C.orange },
      { range: ['C', 'C'], label: '예상 연간 절감액', main: `$${aUsd.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`, sub: `약 ₩${Math.round(aUsd * rate).toLocaleString('ko-KR')}`, bg: C.blueSoft, fg: C.blue },
      { range: ['D', 'D'], label: 'Quick Win (즉시 조치)', main: `$${qUsd.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} /월`, sub: `연 ₩${Math.round(qUsd * 12 * rate).toLocaleString('ko-KR')}`, bg: C.emeraldSoft, fg: C.emerald },
      { range: ['E', 'F'], label: '최적화 대상 / 성능 위험', main: `${kpis.optimizableResourcesCount || 0}건 / 전체 ${kpis.totalResourcesAnalyzed || 0}건`, sub: `성능 병목(Underprovisioned): ${kpis.performanceRiskCount || 0}건`, bg: (kpis.performanceRiskCount || 0) > 0 ? C.roseSoft : C.zebra, fg: (kpis.performanceRiskCount || 0) > 0 ? C.rose : C.navy },
    ];
    ws.getRow(4).height = 20;
    ws.getRow(5).height = 28;
    ws.getRow(6).height = 20;
    for (const kb of kpiBlocks) {
      const [c1, c2] = kb.range;
      if (c1 !== c2) {
        ws.mergeCells(`${c1}4:${c2}4`);
        ws.mergeCells(`${c1}5:${c2}5`);
        ws.mergeCells(`${c1}6:${c2}6`);
      }
      const l = ws.getCell(`${c1}4`); l.value = kb.label;
      l.font = { name: FONT, size: 9, bold: true, color: { argb: C.muted } };
      l.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: kb.bg } };
      l.alignment = { horizontal: 'center', vertical: 'bottom' };
      const m = ws.getCell(`${c1}5`); m.value = kb.main;
      m.font = { name: FONT, size: 15, bold: true, color: { argb: kb.fg } };
      m.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: kb.bg } };
      m.alignment = { horizontal: 'center', vertical: 'middle' };
      const s = ws.getCell(`${c1}6`); s.value = kb.sub;
      s.font = { name: FONT, size: 9, color: { argb: C.slate } };
      s.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: kb.bg } };
      s.alignment = { horizontal: 'center', vertical: 'top' };
      const cols = c1 === c2 ? [c1] : [c1, c2];
      for (const col of cols) {
        ws.getCell(`${col}4`).border = { top: { style: 'medium', color: { argb: kb.fg } }, left: col === c1 ? thinBorder.left : undefined, right: col === c2 ? thinBorder.right : undefined };
        ws.getCell(`${col}5`).border = { left: col === c1 ? thinBorder.left : undefined, right: col === c2 ? thinBorder.right : undefined };
        ws.getCell(`${col}6`).border = { bottom: thinBorder.bottom, left: col === c1 ? thinBorder.left : undefined, right: col === c2 ? thinBorder.right : undefined };
      }
    }
    ws.getRow(7).height = 12;

    // Extended Diagnostics Table
    ws.mergeCells('A8:F8');
    const sec1 = ws.getCell('A8');
    sec1.value = '■ 핵심 FinOps 진단 지표 요약';
    sec1.font = { name: FONT, size: 11, bold: true, color: { argb: C.navy } };
    ws.getRow(8).height = 24;

    const kpiHdr = ['진단 항목', '수치 / 현황', '월간 영향 (USD)', '연간 영향 (KRW)', '비고', ''];
    ws.mergeCells('E9:F9');
    kpiHdr.slice(0, 5).forEach((h, i) => {
      const c = ws.getCell(9, i + 1);
      c.value = h;
      c.font = { name: FONT, size: 10, bold: true, color: { argb: C.white } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.slate } };
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      c.border = thinBorder;
    });
    ws.getCell(9, 6).border = thinBorder;
    ws.getRow(9).height = 24;

    const extBill = Number(ce.lastMonthTotalUsd || 0);
    const finOpsRows = [
      ['Compute Optimizer 상태', meta.computeOptimizerStatus || 'Active', null, null, meta.computeOptimizerNote || '최근 14일 CloudWatch 지표 분석 기준'],
      ['최근 30일 총 청구액 (CE)', extBill > 0 ? `$${extBill.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '미연동', extBill > 0 ? extBill : null, extBill > 0 ? Math.round(extBill * rate) : null, ce.savingsVsBillPercentage ? `청구액 대비 약 ${ce.savingsVsBillPercentage}% 절감 가능` : 'Cost Explorer 기준'],
      ['EKS / RDS Extended Support', `${kpis.extendedSupportCount || 0}건`, Number(kpis.extendedSupportMonthlyUsd || 0), Math.round(Number(kpis.extendedSupportMonthlyUsd || 0) * 12 * rate), '표준 지원 종료 버전 추가 과금 (업그레이드 시 제거)'],
      ['네트워크 (EIP/ALB/NAT)', `EIP ${kpis.unattachedEipCount || 0}/${kpis.totalEipCount || 0} · ALB ${kpis.idleOrNoTargetAlbCount || 0}/${kpis.totalAlbCount || 0} · NAT ${kpis.idleOrRedundantNatGwCount || 0}/${kpis.totalNatGwCount || 0}`, null, null, '미사용 IPv4, 유휴 ALB, NAT GW & S3 Endpoint 점검'],
      ['스토리지·로그 수명주기', `스냅샷 ${kpis.agedSnapshotCount || 0}개(${kpis.agedSnapshotTotalGb || 0}GB) · 로그 ${kpis.neverExpireLogGroupCount || 0}개 · S3 ${kpis.s3NoLifecycleBucketCount || 0}개`, Number(kpis.storageLifecycleMonthlyUsd || 0), Math.round(Number(kpis.storageLifecycleMonthlyUsd || 0) * 12 * rate), '90일+ 백업 정리, CW Logs 보존주기, S3 Lifecycle'],
    ];
    finOpsRows.forEach((r, idx) => {
      const rn = 10 + idx;
      ws.mergeCells(`E${rn}:F${rn}`);
      ws.getRow(rn).height = 22;
      r.forEach((val, ci) => {
        const c = ws.getCell(rn, ci + 1);
        c.value = val ?? '-';
        c.font = { name: FONT, size: 9.5, bold: ci === 0, color: { argb: C.black } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: idx % 2 === 1 ? C.zebra : C.white } };
        c.border = thinBorder;
        c.alignment = { vertical: 'middle', horizontal: ci === 2 || ci === 3 ? 'right' : 'left', wrapText: true };
        if (ci === 2 && typeof val === 'number') c.numFmt = '"$"#,##0.00';
        if (ci === 3 && typeof val === 'number') c.numFmt = '"₩"#,##0';
      });
      ws.getCell(rn, 6).border = thinBorder;
    });

    // Category Breakdown Table with real Excel SUM formulas
    ws.getRow(15).height = 12;
    ws.mergeCells('A16:F16');
    const sec2 = ws.getCell('A16');
    sec2.value = '■ 카테고리별 예상 절감액 요약 (수식 자동 합산)';
    sec2.font = { name: FONT, size: 11, bold: true, color: { argb: C.navy } };
    ws.getRow(16).height = 24;

    ['카테고리', '점검 수량', '절감 대상', '월간 절감 (USD)', '연간 절감 (KRW)', '절감 비중 (%)'].forEach((h, i) => {
      const c = ws.getCell(17, i + 1);
      c.value = h;
      c.font = { name: FONT, size: 10, bold: true, color: { argb: C.white } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.navy } };
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      c.border = thinBorder;
    });
    ws.getRow(17).height = 24;

    const catEntries = Object.entries(byCat);
    const catStartRow = 18;
    const catEndRow = Math.max(catStartRow, catStartRow + catEntries.length - 1);
    const totRow = catEndRow + 1;
    catEntries.forEach(([key, obj], idx) => {
      const rn = catStartRow + idx;
      const mVal = Number(obj.monthlySavingsUsd || 0);
      const aVal = Number(obj.annualSavingsUsd || 0);
      const rowVals = [
        catLabelMap[key] || key,
        Number(obj.count || 0),
        Number(obj.optimizableCount || 0),
        mVal,
        Math.round(aVal * rate),
        { formula: `IF($D$${totRow}=0,0,D${rn}/$D$${totRow})` }
      ];
      ws.getRow(rn).height = 22;
      rowVals.forEach((v, ci) => {
        const c = ws.getCell(rn, ci + 1);
        c.value = v;
        c.font = { name: FONT, size: 9.5, bold: ci === 0, color: { argb: C.black } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: idx % 2 === 1 ? C.zebra : C.white } };
        c.border = thinBorder;
        c.alignment = { vertical: 'middle', horizontal: ci === 0 ? 'left' : (ci <= 2 ? 'center' : 'right') };
        if (ci === 1 || ci === 2) c.numFmt = '#,##0';
        if (ci === 3) c.numFmt = '"$"#,##0.00';
        if (ci === 4) c.numFmt = '"₩"#,##0';
        if (ci === 5) c.numFmt = '0.0%';
      });
    });
    if (catEntries.length > 0) {
      ws.getRow(totRow).height = 24;
      const totVals = [
        '합계 (Total)',
        { formula: `SUM(B${catStartRow}:B${catEndRow})` },
        { formula: `SUM(C${catStartRow}:C${catEndRow})` },
        { formula: `SUM(D${catStartRow}:D${catEndRow})` },
        { formula: `SUM(E${catStartRow}:E${catEndRow})` },
        { formula: `SUM(F${catStartRow}:F${catEndRow})` },
      ];
      totVals.forEach((v, ci) => {
        const c = ws.getCell(totRow, ci + 1);
        c.value = v;
        c.font = { name: FONT, size: 10, bold: true, color: { argb: C.emerald } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.emeraldSoft } };
        c.border = thinBorder;
        c.alignment = { vertical: 'middle', horizontal: ci === 0 ? 'left' : (ci <= 2 ? 'center' : 'right') };
        if (ci === 1 || ci === 2) c.numFmt = '#,##0';
        if (ci === 3) c.numFmt = '"$"#,##0.00';
        if (ci === 4) c.numFmt = '"₩"#,##0';
        if (ci === 5) c.numFmt = '0.0%';
      });
    }

    // Helper for Detail Sheets
    const addDetailSheet = (sheetName, list) => {
      const ds = wb.addWorksheet(sheetName, {
        views: [{ state: 'frozen', ySplit: 1 }],
        pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 }
      });
      const hdrs = [
        '카테고리', '리소스명', '리소스 ID', '리전', '환경', '담당팀',
        '진단 상태', '현재 스펙', '권고 스펙', '사용률 / 근거',
        '난이도', '월 절감 (USD)', '연 절감 (KRW)', '절감률', '실행 가이드 및 주의사항'
      ];
      const widths = [15, 24, 24, 15, 13, 14, 16, 26, 28, 30, 11, 14, 16, 9, 48];
      ds.columns = widths.map(w => ({ width: w }));

      const hRow = ds.getRow(1);
      hRow.height = 28;
      hdrs.forEach((h, i) => {
        const c = hRow.getCell(i + 1);
        c.value = h;
        c.font = { name: FONT, size: 9.5, bold: true, color: { argb: C.white } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.navy } };
        c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
        c.border = thinBorder;
      });
      ds.autoFilter = { from: { row: 1, column: 1 }, to: { row: Math.max(1, list.length + 1), column: hdrs.length } };

      list.forEach((item, idx) => {
        const mVal = Number(item.monthlySavingsUsd || 0);
        const aVal = Number(item.annualSavingsUsd || 0);
        const fNorm = String(item.finding || '').trim().toUpperCase().replace(/[_-]/g, '');
        const isOptSame = fNorm === 'OPTIMIZED' || (item.currentConfig === item.recommendedConfig && mVal <= 0 && fNorm !== 'UNDERPROVISIONED');
        const recStr = isOptSame
          ? '적정 유지 (변경 불필요)'
          : (item.recommendedConfig || '') + (item.alternativeConfig ? `\n(x86 대안: ${item.alternativeConfig})` : '');
        const guideStr = (item.actionGuidance || '') + (item.compatibilityWarning ? `\n${item.compatibilityWarning}` : '');

        const row = ds.getRow(idx + 2);
        const vals = [
          cleanText(item.category),
          cleanText(item.name),
          cleanText(item.id),
          cleanText(item.region || meta.region || '-'),
          cleanText(item.environment || '-'),
          cleanText(item.owner || '-'),
          cleanText(item.finding),
          cleanText(item.currentConfig),
          cleanText(recStr),
          cleanText(item.utilizationSummary),
          cleanText(item.migrationEffort),
          mVal,
          Math.round(aVal * rate),
          Number(item.savingsPercentage || 0) / 100,
          cleanText(guideStr),
        ];
        const fStyle = findingStyle(item.finding, item.category);
        const zebraBg = idx % 2 === 1 ? C.zebra : C.white;
        vals.forEach((v, ci) => {
          const c = row.getCell(ci + 1);
          c.value = v;
          c.border = thinBorder;
          c.font = { name: FONT, size: 9, color: { argb: C.black } };
          c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: zebraBg } };
          c.alignment = {
            vertical: 'middle',
            horizontal: ci === 6 || ci === 10 || ci === 3 || ci === 4 ? 'center' : (ci >= 11 && ci <= 13 ? 'right' : 'left'),
            wrapText: true
          };
          if (ci === 6) {
            c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fStyle.bg } };
            c.font = { name: FONT, size: 9, bold: true, color: { argb: fStyle.fg } };
          }
          if (ci === 11) {
            c.numFmt = '"$"#,##0.00';
            if (mVal > 0) c.font = { name: FONT, size: 9, bold: true, color: { argb: C.orange } };
          }
          if (ci === 12) {
            c.numFmt = '"₩"#,##0';
            if (mVal > 0) c.font = { name: FONT, size: 9, bold: true, color: { argb: C.emerald } };
          }
          if (ci === 13) c.numFmt = '0.0%';
        });
        const maxLines = Math.max(
          1,
          Math.ceil(String(guideStr).length / 46),
          Math.ceil(String(recStr).length / 26),
          String(guideStr).split('\n').length
        );
        row.height = Math.min(90, Math.max(24, maxLines * 14 + 6));
      });
    };

    addDetailSheet('2. 전체 권고 명세', items);
    addDetailSheet('3. EC2 · EBS', items.filter(i => i.category === 'EC2' || i.category === 'EBS'));
    addDetailSheet('4. RDS · ECS · Lambda', items.filter(i => i.category === 'RDS' || i.category === 'ECS' || i.category === 'Lambda'));
    addDetailSheet('5. 유휴 리소스', items.filter(i => i.category === 'Idle'));
    addDetailSheet('6. 확장지원·네트워크·스토리지', items.filter(i => ['ExtendedSupport', 'Network', 'StorageLifecycle'].includes(i.category)));

    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AWS_Compute_Optimizer_Report_${acctSafe}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function buildExecutiveReportHtml(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율', forWord = false) {
    const meta = (state && state.metadata) || {};
    const kpis = (state && state.kpis) || {};
    const items = (state && state.items) || [];
    const byCat = (state && state.byCategory) || {};
    const actionPlan = (state && state.actionPlan) || {};
    const ce = (state && state.costExplorer) || {};
    const rate = Number(krwRate) || 1384.5;
    const fmtUsd = v => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const fmtKrw = v => '₩' + Math.round(Number(v || 0) * rate).toLocaleString('ko-KR');

    const monthlyUsd = Number(kpis.totalMonthlySavingsUsd || 0);
    const annualUsd = Number(kpis.totalAnnualSavingsUsd || 0);
    const quickUsd = Number(kpis.quickWinMonthlySavingsUsd || 0);
    const coStatus = meta.computeOptimizerStatus || 'Active';
    const collectedStr = String(meta.collectedAt || '').slice(0, 19).replace('T', ' ') || new Date().toISOString().slice(0, 19).replace('T', ' ');
    const billUsd = Number(ce.lastMonthTotalUsd || 0);
    const billPct = ce.savingsVsBillPercentage;

    const catLabelMap = {
      EC2: 'EC2 인스턴스', EBS: 'EBS 볼륨', RDS: 'RDS / Aurora',
      ECS: 'ECS Fargate', Lambda: 'Lambda', Idle: '유휴 리소스',
      ExtendedSupport: 'Extended Support', Network: '네트워크 (EIP/ALB/NAT)',
      StorageLifecycle: '스토리지·로그 수명주기'
    };

    const findingMeta = (item) => {
      const fNorm = String(item.finding || '').trim().toUpperCase().replace(/[_-]/g, '');
      const isOptSame = fNorm === 'OPTIMIZED' || (
        item.currentConfig === item.recommendedConfig && Number(item.monthlySavingsUsd || 0) <= 0 && fNorm !== 'UNDERPROVISIONED'
      );
      if (fNorm === 'UNDERPROVISIONED') return { bg: '#fff1f2', fg: '#be123c', bd: '#fecdd3', label: 'Underprovisioned', isOptSame: false };
      if (fNorm === 'OVERPROVISIONED') return { bg: '#eff6ff', fg: '#1d4ed8', bd: '#bfdbfe', label: 'Overprovisioned', isOptSame: false };
      if (fNorm === 'NOTOPTIMIZED') return { bg: '#fef3c7', fg: '#92400e', bd: '#fcd34d', label: 'NotOptimized', isOptSame: false };
      if (fNorm === 'EXTENDEDSUPPORT') return { bg: '#f5f3ff', fg: '#6d28d9', bd: '#ddd6fe', label: 'Extended Support', isOptSame: false };
      if (item.category === 'Idle' || fNorm === 'IDLE' || fNorm === 'UNATTACHED') return { bg: '#fff7ed', fg: '#c2410c', bd: '#fed7aa', label: `${escapeHtml(item.finding)} (유휴)`, isOptSame: false };
      if (isOptSame) return { bg: '#ecfdf5', fg: '#047857', bd: '#a7f3d0', label: 'Optimized (적정)', isOptSame: true };
      return { bg: '#f1f5f9', fg: '#334155', bd: '#cbd5e1', label: escapeHtml(item.finding), isOptSame: false };
    };

    // Category chart & table
    const catEntries = Object.entries(byCat).sort((a, b) => Number(b[1].monthlySavingsUsd || 0) - Number(a[1].monthlySavingsUsd || 0));
    const maxCatUsd = Math.max(1, ...catEntries.map(([, c]) => Number(c.monthlySavingsUsd || 0)));
    const totalCatUsd = catEntries.reduce((s, [, c]) => s + Number(c.monthlySavingsUsd || 0), 0);

    const catBarColors = ['#2563eb', '#ea580c', '#059669', '#7c3aed', '#0891b2', '#d97706', '#dc2626', '#475569', '#64748b'];
    const svgRows = catEntries.map(([k, c], idx) => {
      const mVal = Number(c.monthlySavingsUsd || 0);
      const y = 16 + idx * 30;
      const barW = Math.max(mVal > 0 ? 4 : 0, Math.round((mVal / maxCatUsd) * 320));
      const color = catBarColors[idx % catBarColors.length];
      const pct = totalCatUsd > 0 ? ((mVal / totalCatUsd) * 100).toFixed(1) : '0.0';
      return `
        <text x="0" y="${y + 13}" font-size="11.5" font-weight="600" fill="#1e293b">${escapeHtml(catLabelMap[k] || k)} (${c.optimizableCount}/${c.count})</text>
        <rect x="190" y="${y + 2}" width="320" height="14" rx="7" fill="#e2e8f0" />
        <rect x="190" y="${y + 2}" width="${barW}" height="14" rx="7" fill="${color}" />
        <text x="520" y="${y + 13}" font-size="11.5" font-weight="700" fill="#0f172a">${fmtUsd(mVal)}/월 (${pct}%)</text>`;
    }).join('');
    const svgHeight = Math.max(60, 28 + catEntries.length * 30);
    const catSvgHtml = forWord
      ? ''
      : `<svg viewBox="0 0 680 ${svgHeight}" width="100%" style="max-width:100%; height:auto; display:block;" xmlns="http://www.w3.org/2000/svg">${svgRows}</svg>`;

    const catTableRows = catEntries.map(([k, c], idx) => {
      const mVal = Number(c.monthlySavingsUsd || 0);
      const pctNum = Math.round((mVal / maxCatUsd) * 100);
      const share = totalCatUsd > 0 ? ((mVal / totalCatUsd) * 100).toFixed(1) : '0.0';
      const col = catBarColors[idx % catBarColors.length];
      return `
        <tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'};">
          <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; font-weight:700; color:#0f172a;">${escapeHtml(catLabelMap[k] || k)}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${c.optimizableCount} / ${c.count}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">
            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                <td width="${Math.max(pctNum, mVal > 0 ? 4 : 0)}%" style="background:${col}; height:8px; font-size:1px; line-height:8px;">&nbsp;</td>
                <td width="${100 - Math.max(pctNum, mVal > 0 ? 4 : 0)}%" style="background:#e2e8f0; height:8px; font-size:1px; line-height:8px;">&nbsp;</td>
              </tr>
            </table>
          </td>
          <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700; color:#0f172a; white-space:nowrap;">${fmtUsd(mVal)}</td>
          <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#047857; font-weight:600; white-space:nowrap;">${fmtKrw(c.annualSavingsUsd)}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right; color:#475569;">${share}%</td>
        </tr>`;
    }).join('');

    // Top 5 Quick Wins
    const topQuickWins = (actionPlan.phase1QuickWins && actionPlan.phase1QuickWins.length > 0
      ? actionPlan.phase1QuickWins
      : [...items].filter(i => Number(i.monthlySavingsUsd || 0) > 0).sort((a, b) => Number(b.monthlySavingsUsd || 0) - Number(a.monthlySavingsUsd || 0))
    ).slice(0, 5);
    const quickWinRows = topQuickWins.map((it, idx) => `
      <tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'};">
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:800; color:#1d4ed8;">${idx + 1}</td>
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;"><strong>${escapeHtml(it.name)}</strong><br/><span style="font-size:10px; color:#64748b;">${escapeHtml(it.category)} · ${escapeHtml(it.id)}</span></td>
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; font-size:11px; color:#334155;">${escapeHtml(it.currentConfig)} → <strong style="color:#ea580c;">${escapeHtml(it.recommendedConfig)}</strong></td>
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:800; color:#ea580c; white-space:nowrap;">${fmtUsd(it.monthlySavingsUsd)}/월<br/><span style="font-size:10px; color:#475569; font-weight:600;">연 ${fmtKrw(it.annualSavingsUsd)}</span></td>
      </tr>`).join('');

    // 3-Phase Roadmap counts
    const p1List = actionPlan.phase1QuickWins || [];
    const p2List = actionPlan.phase2ArchModernization || [];
    const p3List = actionPlan.phase3PerformanceStabilization || [];
    const sumMonthly = arr => arr.reduce((s, x) => s + Number(x.monthlySavingsUsd || 0), 0);

    // Unique Architecture / FinOps Warnings
    const warnSet = new Set();
    const warnItems = [];
    for (const it of items) {
      if (it.compatibilityWarning && !warnSet.has(it.compatibilityWarning)) {
        warnSet.add(it.compatibilityWarning);
        warnItems.push({ cat: it.category, name: it.name, msg: it.compatibilityWarning });
      }
    }
    const warnSectionHtml = warnItems.length > 0 ? `
      <div style="margin-top:16px; border:1px solid #fcd34d; background:#fffbeb; border-left:5px solid #d97706; border-radius:6px; padding:12px 16px;">
        <div style="font-size:12.5px; font-weight:800; color:#92400e; margin-bottom:6px;">⚠️ 주요 아키텍처 / 운영 사전 확인 사항 (${warnItems.length}건)</div>
        ${warnItems.slice(0, 6).map(w => `<div style="font-size:11px; color:#78350f; margin-bottom:4px; line-height:1.45;">• <strong>[${escapeHtml(w.cat)} · ${escapeHtml(w.name)}]</strong> ${escapeHtml(w.msg)}</div>`).join('')}
      </div>` : '';

    // Detailed Table Rows
    let rowsHtml = '';
    items.forEach((item, idx) => {
      const fm = findingMeta(item);
      const mVal = Number(item.monthlySavingsUsd || 0);
      const details = Array.isArray(item.detailItems) ? item.detailItems : [];
      const specHtml = fm.isOptSame
        ? `<div style="margin-top:3px;"><span style="display:inline-block; background:#d1fae5; color:#065f46; border:1px solid #6ee7b7; font-size:9.5px; font-weight:700; padding:1px 6px; border-radius:4px;">적정 유지</span> <span style="color:#059669; font-weight:700; font-size:11px;">스펙 변경 불필요</span></div>`
        : `<div style="margin-top:3px;"><span style="display:inline-block; background:#dc2626; color:#fff; font-size:9.5px; font-weight:700; padding:1px 5px; border-radius:3px;">권고</span> <span style="color:#ea580c; font-weight:800; font-size:11px;">${escapeHtml(item.recommendedConfig)}</span></div>`;
      const warnInline = item.compatibilityWarning
        ? `<div style="margin-top:4px; padding:3px 6px; border-radius:3px; background:#fef3c7; border:1px solid #fcd34d; color:#92400e; font-size:9.5px; line-height:1.35;">${escapeHtml(item.compatibilityWarning)}</div>`
        : '';
      const detailInline = details.length > 0
        ? `<div style="margin-top:3px; font-size:9.5px; color:#475569;">📋 대상 상위 ${details.length}건: ${escapeHtml(details.slice(0, 3).join(', '))}${details.length > 3 ? ` 외 ${details.length - 3}건` : ''}</div>`
        : '';
      const savHtml = mVal <= 0
        ? '<span style="color:#94a3b8;">-</span>'
        : `<div style="font-weight:800; font-size:12.5px; color:#ea580c;">${fmtUsd(mVal)}<span style="font-size:10px; color:#64748b; font-weight:400;">/월</span></div>
           <div style="font-size:10px; color:#047857; font-weight:700;">연 ${fmtKrw(item.annualSavingsUsd)}</div>
           <div style="font-size:9.5px; color:#c2410c; font-weight:700;">(-${item.savingsPercentage}%)</div>`;
      rowsHtml += `
        <tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'}; page-break-inside:avoid; break-inside:avoid;">
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0; font-weight:700; color:#0f172a; font-size:10.5px;">${escapeHtml(item.category)}</td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0;">
            <div style="font-weight:700; color:#0f172a; font-size:11px;">${escapeHtml(item.name)}</div>
            <div style="font-size:9.5px; color:#64748b; font-family:Consolas, monospace;">${escapeHtml(item.id)}</div>
            <div style="font-size:9.5px; color:#475569; margin-top:2px;">${escapeHtml(item.region || meta.region || '-')} · Env: ${escapeHtml(item.environment)} · Owner: ${escapeHtml(item.owner)}</div>
          </td>
          <td style="padding:8px 6px; border-bottom:1px solid #e2e8f0; text-align:center; white-space:nowrap;">
            <span style="display:inline-block; padding:2px 8px; border-radius:99px; font-size:9.5px; font-weight:700; background:${fm.bg}; color:${fm.fg}; border:1px solid ${fm.bd};">${fm.label}</span>
          </td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0;">
            <div style="color:#475569; font-size:10.5px;">현재: <span style="font-family:Consolas, monospace;">${escapeHtml(item.currentConfig)}</span></div>
            ${specHtml}
            ${warnInline}
          </td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0; font-size:10.5px; color:#334155;">
            <div>${escapeHtml(item.utilizationSummary)}</div>
            <div style="font-size:10px; color:#475569; margin-top:2px;">→ ${escapeHtml(item.actionGuidance || '')}</div>
            ${detailInline}
          </td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0; text-align:right; white-space:nowrap;">${savHtml}</td>
        </tr>`;
    });

    const coBanner = coStatus.toLowerCase() !== 'active' ? `
      <div style="margin:14px 0; padding:10px 14px; border-radius:6px; background:#fffbeb; border:1px solid #f59e0b; color:#92400e; font-size:11.5px;">
        <strong>⚠️ Compute Optimizer 미가입(${escapeHtml(coStatus)}) 안내:</strong> Extended Support, 네트워크, 스토리지·로그 점검 결과는 정상 수집되었습니다. AWS 콘솔에서 Compute Optimizer 무료 Opt-In 후 14일 뒤 재진단하면 EC2/EBS/RDS/ECS/Lambda 권고가 추가됩니다.
      </div>` : '';

    const topBar = forWord ? '' : `
      <div class="no-print">
        <div><strong>AWS Compute Optimizer 경영진 보고서 미리보기</strong> — 인쇄(Ctrl+P) → <em>PDF로 저장</em>(용지: A4 가로, 배경 그래픽 체크)을 권장합니다.</div>
        <button class="btn-print" onclick="window.print()">🖨️ PDF 저장 / 인쇄</button>
      </div>`;

    const coverBlock = forWord ? `
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin-bottom:24px;">
        <tr>
          <td style="background:#0f172a; padding:36px 32px; color:#ffffff; border-bottom:6px solid #2563eb;">
            <div style="font-size:11px; letter-spacing:2px; color:#93c5fd; font-weight:700; margin-bottom:12px;">AWS WELL-ARCHITECTED COST OPTIMIZATION ASSESSMENT</div>
            <div style="font-size:28px; font-weight:800; line-height:1.25; margin-bottom:10px;">AWS Compute Optimizer<br/>비용 최적화 진단 보고서</div>
            <div style="font-size:13px; color:#cbd5e1;">인프라 라이트사이징 · 유휴 자원 정리 · Extended Support · 네트워크 &amp; 스토리지 FinOps 종합 진단</div>
          </td>
        </tr>
      </table>
      <table width="100%" cellpadding="10" cellspacing="0" style="border-collapse:collapse; border:1px solid #cbd5e1; margin-bottom:28px; font-size:12px;">
        <tr style="background:#f8fafc;"><td width="28%" style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">진단 대상 계정</td><td style="border-bottom:1px solid #e2e8f0; font-weight:700; color:#0f172a;">${escapeHtml(meta.accountId || '-')} (${escapeHtml(meta.accountAlias || '-')})</td></tr>
        <tr><td style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">대상 리전 / 분석 기간</td><td style="border-bottom:1px solid #e2e8f0;">${escapeHtml(meta.region || '-')} (최근 ${meta.lookBackPeriodInDays || 14}일 CloudWatch 지표)</td></tr>
        <tr style="background:#f8fafc;"><td style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">Compute Optimizer 상태</td><td style="border-bottom:1px solid #e2e8f0;">${escapeHtml(coStatus)}</td></tr>
        <tr><td style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">적용 환율</td><td style="border-bottom:1px solid #e2e8f0;">1 USD = ₩${rate.toLocaleString('ko-KR')} (${escapeHtml(fxSource)})</td></tr>
        <tr style="background:#f8fafc;"><td style="font-weight:700; color:#475569;">보고서 기준 일시</td><td>${escapeHtml(collectedStr)} UTC</td></tr>
      </table>
      <table width="100%" cellpadding="14" cellspacing="0" style="border-collapse:collapse; background:#fff7ed; border:1px solid #fed7aa; border-left:5px solid #ea580c; margin-bottom:20px;">
        <tr>
          <td>
            <div style="font-size:11px; color:#9a3412; font-weight:700;">핵심 진단 결과 요약</div>
            <div style="font-size:18px; font-weight:800; color:#ea580c; margin-top:4px;">월 ${fmtUsd(monthlyUsd)} (${fmtKrw(monthlyUsd)}) &nbsp;/&nbsp; 연 ${fmtUsd(annualUsd)} (${fmtKrw(annualUsd)}) 절감 가능</div>
            <div style="font-size:11.5px; color:#475569; margin-top:4px;">전체 분석 리소스 ${kpis.totalResourcesAnalyzed || 0}건 중 최적화 대상 ${kpis.optimizableResourcesCount || 0}건 · 성능 병목 위험 ${kpis.performanceRiskCount || 0}건</div>
          </td>
        </tr>
      </table>
      <div style="font-size:10.5px; color:#64748b; margin-top:80px; border-top:1px solid #cbd5e1; padding-top:10px;">본 보고서는 AWS Read-Only API 기반의 추정 절감액을 포함하며, 운영 반영 전 스테이징 환경에서의 호환성·성능 검증을 권장합니다.</div>
      <div style="page-break-after:always; break-after:page;"></div>` : `
      <div style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 65%,#1d4ed8 100%); color:#fff; border-radius:10px; padding:22px 26px; margin-bottom:18px; display:flex; justify-content:space-between; align-items:flex-end; gap:20px;">
        <div>
          <div style="font-size:10.5px; letter-spacing:1.4px; color:#93c5fd; font-weight:700; margin-bottom:6px;">AWS WELL-ARCHITECTED COST OPTIMIZATION REPORT</div>
          <h1 style="margin:0; font-size:24px; font-weight:800; letter-spacing:-0.3px;">AWS Compute Optimizer 비용 최적화 진단 리포트</h1>
          <div style="margin-top:6px; font-size:12px; color:#cbd5e1;">인프라 라이트사이징 · 유휴 자원 · Extended Support · 네트워크 &amp; 스토리지 FinOps 종합</div>
        </div>
        <div style="text-align:right; font-size:11px; color:#e2e8f0; line-height:1.65; white-space:nowrap;">
          <div><strong>Account:</strong> ${escapeHtml(meta.accountId || '-')} (${escapeHtml(meta.accountAlias || '-')})</div>
          <div><strong>Region:</strong> ${escapeHtml(meta.region || '-')} &nbsp;|&nbsp; <strong>CO:</strong> ${escapeHtml(coStatus)}</div>
          <div><strong>환율:</strong> ₩${rate.toLocaleString('ko-KR')}/USD (${escapeHtml(fxSource)})</div>
          <div><strong>진단일:</strong> ${escapeHtml(collectedStr)} UTC</div>
        </div>
      </div>`;

    return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="ko">
<head>
<meta charset="UTF-8">
<title>AWS Compute Optimizer 비용 최적화 리포트 - ${escapeHtml(meta.accountId || 'AWS')}</title>
<style>
  @page { size: A4 landscape; margin: 12mm 13mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Pretendard', 'Malgun Gothic', -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; margin: 0; padding: 24px 28px; background: #ffffff; line-height: 1.45; }
  .no-print { margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 11px 18px; border-radius: 8px; font-size: 12.5px; }
  .btn-print { background: #2563eb; color: #fff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 12px; }
  h2.sec { font-size: 14.5px; font-weight: 800; color: #0f172a; margin: 20px 0 8px 0; padding-left: 10px; border-left: 4px solid #2563eb; }
  table.data { width: 100%; border-collapse: collapse; margin-top: 6px; }
  table.data thead { display: table-header-group; }
  table.data th { background: #0f172a; color: #ffffff; text-align: left; padding: 8px 8px; font-size: 10.5px; font-weight: 700; }
  .page-break { page-break-before: always; break-before: page; }
  @media print {
    .no-print { display: none !important; }
    body { padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body>
  ${topBar}
  ${coverBlock}
  ${coBanner}

  <h2 class="sec" style="margin-top:0;">1. 경영진 핵심 요약 (Executive Summary)</h2>
  <table width="100%" cellpadding="0" cellspacing="8" style="border-collapse:separate; margin:0 -8px 8px -8px;">
    <tr>
      <td width="25%" style="border:1px solid #fed7aa; border-top:4px solid #ea580c; border-radius:6px; padding:12px 14px; background:#fff7ed; vertical-align:top;">
        <div style="font-size:10.5px; color:#9a3412; font-weight:700;">예상 월간 총 절감액</div>
        <div style="font-size:21px; font-weight:800; color:#ea580c; margin-top:4px;">${fmtUsd(monthlyUsd)}</div>
        <div style="font-size:11.5px; font-weight:700; color:#0f172a; margin-top:2px;">월 약 ${fmtKrw(monthlyUsd)}</div>
        ${billUsd > 0 && billPct != null ? `<div style="font-size:10px; color:#c2410c; font-weight:700; margin-top:3px;">최근 30일 청구액($${Math.round(billUsd).toLocaleString()}) 대비 -${billPct}%</div>` : ''}
      </td>
      <td width="25%" style="border:1px solid #bfdbfe; border-top:4px solid #2563eb; border-radius:6px; padding:12px 14px; background:#eff6ff; vertical-align:top;">
        <div style="font-size:10.5px; color:#1e40af; font-weight:700;">예상 연간 총 절감액 (12개월)</div>
        <div style="font-size:21px; font-weight:800; color:#1d4ed8; margin-top:4px;">${fmtUsd(annualUsd)}</div>
        <div style="font-size:11.5px; font-weight:700; color:#0f172a; margin-top:2px;">연 약 ${fmtKrw(annualUsd)}</div>
      </td>
      <td width="25%" style="border:1px solid #a7f3d0; border-top:4px solid #059669; border-radius:6px; padding:12px 14px; background:#ecfdf5; vertical-align:top;">
        <div style="font-size:10.5px; color:#065f46; font-weight:700;">Quick Win (즉시 조치)</div>
        <div style="font-size:21px; font-weight:800; color:#047857; margin-top:4px;">${fmtUsd(quickUsd)}<span style="font-size:12px; font-weight:600;">/월</span></div>
        <div style="font-size:11px; color:#065f46; margin-top:2px;">난이도 Low 이하 · 연 ${fmtKrw(quickUsd * 12)}</div>
      </td>
      <td width="25%" style="border:1px solid #cbd5e1; border-top:4px solid #0f172a; border-radius:6px; padding:12px 14px; background:#f8fafc; vertical-align:top;">
        <div style="font-size:10.5px; color:#475569; font-weight:700;">최적화 대상 / 성능 위험</div>
        <div style="font-size:21px; font-weight:800; color:#0f172a; margin-top:4px;">${kpis.optimizableResourcesCount || 0}건 <span style="font-size:13px; color:#dc2626;">(위험 ${kpis.performanceRiskCount || 0})</span></div>
        <div style="font-size:11px; color:#475569; margin-top:2px;">전체 ${kpis.totalResourcesAnalyzed || 0}개 리소스 분석 완료</div>
      </td>
    </tr>
  </table>

  <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; border:1px solid #e2e8f0; background:#f8fafc; font-size:11px; margin-bottom:14px;">
    <tr>
      <td width="33%" style="border-right:1px solid #e2e8f0;"><strong>⏳ Extended Support:</strong> ${kpis.extendedSupportCount || 0}건 (${fmtUsd(kpis.extendedSupportMonthlyUsd || 0)}/월)</td>
      <td width="34%" style="border-right:1px solid #e2e8f0;"><strong>🌐 네트워크 점검:</strong> 미사용 EIP ${kpis.unattachedEipCount || 0}/${kpis.totalEipCount || 0} · 유휴 ALB ${kpis.idleOrNoTargetAlbCount || 0}/${kpis.totalAlbCount || 0} · NAT ${kpis.idleOrRedundantNatGwCount || 0}/${kpis.totalNatGwCount || 0}</td>
      <td width="33%"><strong>🗄️ 스토리지·로그:</strong> 90일+ 스냅샷 ${kpis.agedSnapshotCount || 0}개(${kpis.agedSnapshotTotalGb || 0}GB) · 로그 ${kpis.neverExpireLogGroupCount || 0}개 · S3 ${kpis.s3NoLifecycleBucketCount || 0}개</td>
    </tr>
  </table>

  <h2 class="sec">2. 서비스 카테고리별 절감 기회 분석</h2>
  ${catSvgHtml ? `<div style="border:1px solid #e2e8f0; border-radius:6px; padding:12px 16px; background:#f8fafc; margin-bottom:10px;">${catSvgHtml}</div>` : ''}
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
    <tbody>${catTableRows}</tbody>
  </table>

  <div class="page-break"></div>

  <h2 class="sec" style="margin-top:0;">3. 단계별 실행 로드맵 (3-Phase Action Plan)</h2>
  <table width="100%" cellpadding="0" cellspacing="8" style="border-collapse:separate; margin:0 -8px 12px -8px;">
    <tr>
      <td width="33%" style="border:1px solid #a7f3d0; border-left:5px solid #059669; background:#ecfdf5; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#065f46;">PHASE 1 · 즉시 실행 (Quick Wins)</div>
        <div style="font-size:16px; font-weight:800; color:#047857; margin:4px 0;">${p1List.length}건 · ${fmtUsd(sumMonthly(p1List))}/월</div>
        <div style="font-size:10.5px; color:#334155;">유휴 자원 정리, gp2→gp3 전환, 저위험 리사이징, 로그·S3 수명주기 정책 적용</div>
      </td>
      <td width="33%" style="border:1px solid #bfdbfe; border-left:5px solid #2563eb; background:#eff6ff; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#1e40af;">PHASE 2 · 아키텍처 현대화</div>
        <div style="font-size:16px; font-weight:800; color:#1d4ed8; margin:4px 0;">${p2List.length}건 · ${fmtUsd(sumMonthly(p2List))}/월</div>
        <div style="font-size:10.5px; color:#334155;">Graviton(ARM64) 전환, 버전 업그레이드(Extended Support 해소), RI/SP 재검토</div>
      </td>
      <td width="34%" style="border:1px solid #fecdd3; border-left:5px solid #dc2626; background:#fff1f2; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#9f1239;">PHASE 3 · 성능 위험 해소</div>
        <div style="font-size:16px; font-weight:800; color:#be123c; margin:4px 0;">${p3List.length}건 · 안정성 우선</div>
        <div style="font-size:10.5px; color:#334155;">Underprovisioned 리소스 스케일업 및 IOPS/Throughput 병목 해소</div>
      </td>
    </tr>
  </table>

  ${topQuickWins.length > 0 ? `
  <h2 class="sec">4. 우선 추진 Top ${topQuickWins.length} 절감 과제</h2>
  <table class="data">
    <thead>
      <tr>
        <th width="6%" style="text-align:center;">순위</th>
        <th width="28%">리소스명 / 식별자</th>
        <th width="46%">변경 권고 요약</th>
        <th width="20%" style="text-align:right;">예상 절감액</th>
      </tr>
    </thead>
    <tbody>${quickWinRows}</tbody>
  </table>` : ''}

  ${warnSectionHtml}

  <div class="page-break"></div>

  <h2 class="sec" style="margin-top:0;">5. 리소스별 상세 최적화 권고 명세 (총 ${items.length}건)</h2>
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
    <tbody>${rowsHtml}</tbody>
  </table>

  <div style="margin-top:18px; padding-top:10px; border-top:1px solid #cbd5e1; font-size:10px; color:#64748b; display:flex; justify-content:space-between;">
    <span>AWS Compute Optimizer FinOps Studio · Well-Architected Cost Optimization Pillar 기반</span>
    <span>환율: 1 USD = ₩${rate.toLocaleString('ko-KR')} (${escapeHtml(fxSource)}) · 추정치 기준(적용 전 스테이징 검증 권장)</span>
  </div>
</body>
</html>`;
  }

  function exportReportHtml(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율') {
    const html = buildExecutiveReportHtml(state, krwRate, fxSource, false);
    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    } else {
      const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `AWS_Compute_Optimizer_Report_${(state.metadata?.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_')}.html`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }

  function exportReportDoc(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율') {
    const html = '\uFEFF' + buildExecutiveReportHtml(state, krwRate, fxSource, true);
    const blob = new Blob([html], { type: 'application/msword;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AWS_Compute_Optimizer_Executive_Report_${(state.metadata?.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_')}.doc`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  window.normalizeDataset = normalizeDataset;
  window.mergeRawSnapshots = mergeRawSnapshots;
  window.exportReportCsv = exportReportCsv;
  window.exportReportXlsx = exportReportXlsx;
  window.exportReportHtml = exportReportHtml;
  window.exportReportDoc = exportReportDoc;

})(typeof window !== 'undefined' ? window : global);
"""

with open('engine.js', 'w', encoding='utf-8') as f:
    f.write(header + body)

shutil.copyfile('engine.js', os.path.join('frontend', 'engine.js'))
if os.path.exists(os.path.join('frontend', 'index.html')):
    shutil.copyfile(os.path.join('frontend', 'index.html'), 'index.html')

print('engine.js and frontend/engine.js generated & synced successfully!')
