window.EROS_DATA = {
  "generated_at": "2026-12-26T14:57:52.666426+00:00",
  "title": "Eros Health Index",
  "subtitle": "A transparent prototype for tracking embodied connection, synthetic substitution, relational reciprocity, and generativity.",
  "metrics": [
    {
      "id": "partnered_adults",
      "label": "Adults living with spouse or partner",
      "group": "Embodied connection",
      "value": 58.0,
      "unit": "%",
      "year": 2023,
      "region": "US",
      "direction": "higher_better",
      "low_anchor": 50,
      "high_anchor": 70,
      "weight": 1.5,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "Pew Research Center",
      "source_url": "https://www.pewresearch.org/short-reads/2025/01/08/share-of-us-adults-living-without-a-romantic-partner-has-ticked-down-in-recent-years/",
      "note": "Derived as 100 minus the reported 42% living without a spouse or partner.",
      "signal_role": "outcome",
      "domain": "embodied_connection",
      "correlation_cluster": "embodied_partnership",
      "evidence_tier": "B",
      "mapping_confidence": "high",
      "accountability_include": false,
      "effective_weight": 1.5,
      "score": 40.0
    },
    {
      "id": "marriage_desire",
      "label": "Unmarried young adults who want to marry",
      "group": "Embodied connection",
      "value": 69.0,
      "unit": "%",
      "year": 2023,
      "region": "US",
      "direction": "higher_better",
      "low_anchor": 50,
      "high_anchor": 85,
      "weight": 1.2,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "Pew Research Center",
      "source_url": "https://www.pewresearch.org/short-reads/2024/02/15/among-young-adults-without-children-men-are-more-likely-than-women-to-say-they-want-to-be-parents-someday/",
      "note": "Intent is not behavior, so this is weighted below actual partnership.",
      "signal_role": "orientation",
      "domain": "embodied_connection",
      "correlation_cluster": "marriage_orientation",
      "evidence_tier": "B",
      "mapping_confidence": "high",
      "accountability_include": false,
      "effective_weight": 0.8182,
      "score": 54.3
    },
    {
      "id": "marriage_expectation_12th",
      "label": "12th graders expecting to marry someday",
      "group": "Embodied connection",
      "value": 67.0,
      "unit": "%",
      "year": 2023,
      "region": "US",
      "direction": "higher_better",
      "low_anchor": 50,
      "high_anchor": 85,
      "weight": 1.0,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "Pew Research Center / Monitoring the Future",
      "source_url": "https://www.pewresearch.org/short-reads/2025/11/14/12th-grade-girls-are-less-likely-than-boys-to-say-they-want-to-get-married-someday/",
      "note": "Tracks expectation of durable pair-bonding among older adolescents.",
      "accountability_split": {
        "gooner": 0.4,
        "femoid": 0.6,
        "rationale": "Orientation signal with a reported sex gap: 2023 negative pressure is split from 26% of boys versus 39% of girls not saying they expect to marry. This is a directional proxy, not a blame allocation."
      },
      "signal_role": "orientation",
      "domain": "embodied_connection",
      "correlation_cluster": "marriage_orientation",
      "evidence_tier": "B",
      "mapping_confidence": "moderate",
      "accountability_include": true,
      "effective_weight": 0.6818,
      "score": 48.6
    },
    {
      "id": "ai_companion_monthly",
      "label": "Teens using AI companions at least monthly",
      "group": "Synthetic substitution",
      "value": 52.0,
      "unit": "%",
      "year": 2025,
      "region": "US",
      "direction": "lower_better",
      "low_anchor": 0,
      "high_anchor": 60,
      "weight": 1.1,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "Common Sense Media",
      "source_url": "https://www.commonsensemedia.org/research/talk-trust-and-trade-offs-how-and-why-teens-use-ai-companions",
      "note": "Broad usage metric; not every use is romantic or isolating.",
      "accountability_split": {
        "gooner": 1.0,
        "femoid": 0.0,
        "rationale": "Synthetic relational substitution is mapped to the GOONER behavioral archetype regardless of user sex."
      },
      "signal_role": "exposure_proxy",
      "domain": "synthetic_substitution",
      "correlation_cluster": "ai_substitution",
      "evidence_tier": "B",
      "mapping_confidence": "moderate",
      "accountability_include": true,
      "effective_weight": 0.7857,
      "score": 13.3
    },
    {
      "id": "ai_equal_satisfaction",
      "label": "Teens rating AI companion talk as equally or more satisfying than real friends",
      "group": "Synthetic substitution",
      "value": 31.0,
      "unit": "%",
      "year": 2025,
      "region": "US",
      "direction": "lower_better",
      "low_anchor": 0,
      "high_anchor": 40,
      "weight": 1.0,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "Common Sense Media",
      "source_url": "https://www.commonsensemedia.org/research/talk-trust-and-trade-offs-how-and-why-teens-use-ai-companions",
      "note": "Closer to substitution risk than simple trial or occasional use.",
      "accountability_split": {
        "gooner": 1.0,
        "femoid": 0.0,
        "rationale": "Synthetic relational substitution is mapped to the GOONER behavioral archetype regardless of user sex."
      },
      "signal_role": "exposure_proxy",
      "domain": "synthetic_substitution",
      "correlation_cluster": "ai_substitution",
      "evidence_tier": "B",
      "mapping_confidence": "moderate",
      "accountability_include": true,
      "effective_weight": 0.7143,
      "score": 22.5
    },
    {
      "id": "almost_constant_online",
      "label": "Teens online almost constantly",
      "group": "Synthetic substitution",
      "value": 46.0,
      "unit": "%",
      "year": 2024,
      "region": "US",
      "direction": "lower_better",
      "low_anchor": 10,
      "high_anchor": 50,
      "weight": 0.8,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "Pew Research Center",
      "source_url": "https://www.pewresearch.org/internet/2024/12/12/teens-social-media-and-technology-2024/",
      "note": "A proxy for digital saturation, not a direct measure of misdirected eros.",
      "signal_role": "exposure_proxy",
      "domain": "synthetic_substitution",
      "correlation_cluster": "social_withdrawal",
      "evidence_tier": "B",
      "mapping_confidence": "low",
      "accountability_include": false,
      "effective_weight": 0.6095,
      "score": 10.0
    },
    {
      "id": "marriage_rate",
      "label": "Marriage rate",
      "group": "Generativity",
      "value": 6.1,
      "unit": "per 1,000",
      "year": 2023,
      "region": "US",
      "direction": "higher_better",
      "low_anchor": 4,
      "high_anchor": 10,
      "weight": 1.0,
      "include_in_index": true,
      "refresh_mode": "auto_page",
      "source_name": "CDC/NCHS",
      "source_url": "https://www.cdc.gov/nchs/fastats/marriage-divorce.htm",
      "note": "Annual vital-statistics signal. The updater can refresh this page value.",
      "signal_role": "outcome",
      "domain": "generativity",
      "correlation_cluster": "family_formation",
      "evidence_tier": "A",
      "mapping_confidence": "high",
      "accountability_include": false,
      "effective_weight": 0.9524,
      "score": 35.0
    },
    {
      "id": "general_fertility_rate",
      "label": "General fertility rate",
      "group": "Generativity",
      "value": 53.8,
      "unit": "births per 1,000 women 15\u201344",
      "year": 2024,
      "region": "US",
      "direction": "higher_better",
      "low_anchor": 40,
      "high_anchor": 80,
      "weight": 1.1,
      "include_in_index": true,
      "refresh_mode": "auto_page",
      "source_name": "CDC/NCHS",
      "source_url": "https://www.cdc.gov/nchs/nvss/births.htm",
      "note": "Generativity signal. It should not be read as a judgment of individual childlessness.",
      "signal_role": "outcome",
      "domain": "generativity",
      "correlation_cluster": "family_formation",
      "evidence_tier": "A",
      "mapping_confidence": "high",
      "accountability_include": false,
      "effective_weight": 1.0476,
      "score": 34.5
    },
    {
      "id": "youth_porn_exposure_uk",
      "label": "Youth exposed to online pornography before 18",
      "group": "Synthetic substitution",
      "value": 70.0,
      "unit": "%",
      "year": 2025,
      "region": "UK",
      "direction": "lower_better",
      "low_anchor": 20,
      "high_anchor": 80,
      "weight": 1.0,
      "include_in_index": false,
      "refresh_mode": "snapshot",
      "source_name": "Children's Commissioner for England",
      "source_url": "https://www.childrenscommissioner.gov.uk/news-and-blogs/press-notice-children-see-violent-pornography-by-accident-via-social-media-and-as-young-as-six-new-research-from-the-childrens-commissioner-reveals/",
      "note": "Shown as international context but excluded from the US headline composite.",
      "signal_role": "context_only",
      "domain": "synthetic_substitution",
      "correlation_cluster": "porn_exposure",
      "evidence_tier": "B",
      "mapping_confidence": "low",
      "accountability_include": false,
      "effective_weight": 1.0,
      "score": 16.7
    },
    {
      "id": "anti_porn_restriction_support",
      "label": "Young men favoring harder access to online pornography",
      "group": "Countercurrent",
      "value": 60.0,
      "unit": "%",
      "year": 2025,
      "region": "US",
      "direction": "higher_better",
      "low_anchor": 30,
      "high_anchor": 75,
      "weight": 0.5,
      "include_in_index": false,
      "refresh_mode": "snapshot",
      "source_name": "Survey Center on American Life",
      "source_url": "https://www.americansurveycenter.org/newsletter/our-most-noteworthy-survey-findings-of-2025/",
      "note": "Attitude indicator shown as a possible cultural antibody, not an outcome metric.",
      "signal_role": "countercurrent",
      "domain": "synthetic_substitution",
      "correlation_cluster": "porn_exposure",
      "evidence_tier": "B",
      "mapping_confidence": "low",
      "accountability_include": false,
      "effective_weight": 0.5,
      "score": 66.7
    },
    {
      "id": "socializing_average_day",
      "label": "People socializing or communicating on an average day",
      "group": "Embodied connection",
      "value": 30.0,
      "unit": "%",
      "year": 2025,
      "region": "US",
      "direction": "higher_better",
      "low_anchor": 25,
      "high_anchor": 45,
      "weight": 1.3,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "U.S. Bureau of Labor Statistics, American Time Use Survey",
      "source_url": "https://www.bls.gov/news.release/atus.nr0.htm",
      "note": "Direct embodied-socialization outcome. BLS reports 30% in 2025 versus 38% in 2015. The 2025 release also carries a shutdown-related diary-gap and reweighting caveat; this outcome stays neutral in the accountability meter.",
      "signal_role": "outcome",
      "domain": "embodied_connection",
      "correlation_cluster": "social_withdrawal",
      "evidence_tier": "A",
      "mapping_confidence": "high",
      "accountability_include": false,
      "effective_weight": 0.9905,
      "score": 25.0
    },
    {
      "id": "unwanted_sexual_content_online_dating",
      "label": "Online daters receiving unwanted sexually explicit content",
      "group": "Relational reciprocity",
      "value": 38.0,
      "unit": "%",
      "year": 2022,
      "region": "US",
      "direction": "lower_better",
      "low_anchor": 10,
      "high_anchor": 50,
      "weight": 0.9,
      "include_in_index": true,
      "refresh_mode": "snapshot",
      "source_name": "Pew Research Center",
      "source_url": "https://www.pewresearch.org/internet/2023/02/02/from-looking-for-love-to-swiping-the-field-online-dating-in-the-u-s/",
      "note": "Direct adverse-experience signal among people who have used online dating. This is victim-experience prevalence, not perpetrator prevalence; one actor can affect multiple users. Pew also reports 30% experienced continued contact after saying they were not interested, so the two correlated harms are not double-counted here.",
      "signal_role": "impairment",
      "domain": "relational_reciprocity",
      "correlation_cluster": "dating_boundary_failure",
      "evidence_tier": "B",
      "mapping_confidence": "high",
      "accountability_include": true,
      "accountability_split": {
        "gooner": 1.0,
        "femoid": 0.0,
        "rationale": "Unsolicited sexual content is mapped to desire severed from reciprocal relationship. The bucket describes the behavior, not the sex of the actor."
      },
      "effective_weight": 0.9,
      "score": 30.0
    }
  ],
  "series": {
    "young_adult_partnered_pct": [
      {
        "year": 2015,
        "value": 33.46
      },
      {
        "year": 2016,
        "value": 32.95
      },
      {
        "year": 2017,
        "value": 33.05
      },
      {
        "year": 2018,
        "value": 33.51
      },
      {
        "year": 2019,
        "value": 33.54
      },
      {
        "year": 2021,
        "value": 35.46
      },
      {
        "year": 2022,
        "value": 36.03
      },
      {
        "year": 2023,
        "value": 35.91
      },
      {
        "year": 2024,
        "value": 35.31
      },
      {
        "year": 2025,
        "value": 34.46
      }
    ],
    "young_adult_living_alone_pct": [
      {
        "year": 2015,
        "value": 7.21
      },
      {
        "year": 2016,
        "value": 7.31
      },
      {
        "year": 2017,
        "value": 7.43
      },
      {
        "year": 2018,
        "value": 7.62
      },
      {
        "year": 2019,
        "value": 7.96
      },
      {
        "year": 2021,
        "value": 9.01
      },
      {
        "year": 2022,
        "value": 9.51
      },
      {
        "year": 2023,
        "value": 9.96
      },
      {
        "year": 2024,
        "value": 9.8
      },
      {
        "year": 2025,
        "value": 9.87
      }
    ],
    "us_total_fertility_rate": [
      {
        "year": 1960,
        "value": 3.654
      },
      {
        "year": 1961,
        "value": 3.62
      },
      {
        "year": 1962,
        "value": 3.461
      },
      {
        "year": 1963,
        "value": 3.319
      },
      {
        "year": 1964,
        "value": 3.19
      },
      {
        "year": 1965,
        "value": 2.913
      },
      {
        "year": 1966,
        "value": 2.721
      },
      {
        "year": 1967,
        "value": 2.558
      },
      {
        "year": 1968,
        "value": 2.464
      },
      {
        "year": 1969,
        "value": 2.456
      },
      {
        "year": 1970,
        "value": 2.48
      },
      {
        "year": 1971,
        "value": 2.266
      },
      {
        "year": 1972,
        "value": 2.01
      },
      {
        "year": 1973,
        "value": 1.879
      },
      {
        "year": 1974,
        "value": 1.835
      },
      {
        "year": 1975,
        "value": 1.774
      },
      {
        "year": 1976,
        "value": 1.738
      },
      {
        "year": 1977,
        "value": 1.79
      },
      {
        "year": 1978,
        "value": 1.76
      },
      {
        "year": 1979,
        "value": 1.808
      },
      {
        "year": 1980,
        "value": 1.839
      },
      {
        "year": 1981,
        "value": 1.812
      },
      {
        "year": 1982,
        "value": 1.827
      },
      {
        "year": 1983,
        "value": 1.799
      },
      {
        "year": 1984,
        "value": 1.806
      },
      {
        "year": 1985,
        "value": 1.844
      },
      {
        "year": 1986,
        "value": 1.837
      },
      {
        "year": 1987,
        "value": 1.872
      },
      {
        "year": 1988,
        "value": 1.934
      },
      {
        "year": 1989,
        "value": 2.014
      },
      {
        "year": 1990,
        "value": 2.081
      },
      {
        "year": 1991,
        "value": 2.062
      },
      {
        "year": 1992,
        "value": 2.046
      },
      {
        "year": 1993,
        "value": 2.019
      },
      {
        "year": 1994,
        "value": 2.002
      },
      {
        "year": 1995,
        "value": 1.978
      },
      {
        "year": 1996,
        "value": 1.976
      },
      {
        "year": 1997,
        "value": 1.971
      },
      {
        "year": 1998,
        "value": 1.999
      },
      {
        "year": 1999,
        "value": 2.007
      },
      {
        "year": 2000,
        "value": 2.056
      },
      {
        "year": 2001,
        "value": 2.03
      },
      {
        "year": 2002,
        "value": 2.021
      },
      {
        "year": 2003,
        "value": 2.047
      },
      {
        "year": 2004,
        "value": 2.051
      },
      {
        "year": 2005,
        "value": 2.057
      },
      {
        "year": 2006,
        "value": 2.108
      },
      {
        "year": 2007,
        "value": 2.12
      },
      {
        "year": 2008,
        "value": 2.072
      },
      {
        "year": 2009,
        "value": 2.002
      },
      {
        "year": 2010,
        "value": 1.931
      },
      {
        "year": 2011,
        "value": 1.895
      },
      {
        "year": 2012,
        "value": 1.881
      },
      {
        "year": 2013,
        "value": 1.857
      },
      {
        "year": 2014,
        "value": 1.863
      },
      {
        "year": 2015,
        "value": 1.843
      },
      {
        "year": 2016,
        "value": 1.821
      },
      {
        "year": 2017,
        "value": 1.766
      },
      {
        "year": 2018,
        "value": 1.73
      },
      {
        "year": 2019,
        "value": 1.706
      },
      {
        "year": 2020,
        "value": 1.641
      },
      {
        "year": 2021,
        "value": 1.664
      },
      {
        "year": 2022,
        "value": 1.657
      },
      {
        "year": 2023,
        "value": 1.617
      },
      {
        "year": 2024,
        "value": 1.627
      }
    ]
  },
  "version": "1.0.0",
  "methodology": {
    "architecture_version": "signal-architecture-v1.1",
    "signal_roles": {
      "outcome": "Observed state of embodied connection, relationship quality, family formation, or social life.",
      "orientation": "Stated desire or expectation that may precede behavior but is not itself an outcome.",
      "impairment": "Direct harm, loss of control, relationship interference, or adverse experience.",
      "exposure_proxy": "Population exposure or use that may create pressure but does not establish pathology.",
      "mechanism": "Evidence about a plausible behavioral process; usually not a national trend by itself.",
      "context_only": "Relevant context shown without headline weight.",
      "countercurrent": "Potential protective attitude or behavioral countertrend shown without headline weight."
    },
    "evidence_tiers": {
      "A": "Recurring nationally representative government or similarly rigorous national data.",
      "B": "High-quality nationally representative snapshot or slower-moving survey anchor.",
      "C": "Peer-reviewed experimental, longitudinal, or observational mechanism evidence.",
      "WATCHLIST": "Plausible and relevant, but not strong or repeatable enough to score."
    },
    "correlation_cluster_caps": {
      "embodied_partnership": 1.5,
      "marriage_orientation": 1.5,
      "ai_substitution": 1.5,
      "social_withdrawal": 1.6,
      "family_formation": 2.0,
      "dating_boundary_failure": 1.0,
      "porn_exposure": 1.0
    },
    "accountability_rule": "Only metrics explicitly marked accountability_include participate. Each archetype receives an independently normalized weighted severity score after signal-role, evidence-tier, and mapping-confidence modifiers. The public split compares those side severities rather than dividing one shared pressure denominator. Population outcomes remain neutral unless a defensible directional behavioral mapping exists. Comparisons are provisional until each side has at least two independent clusters and one impairment signal.",
    "accountability_role_modifiers": {
      "impairment": 1.0,
      "orientation": 0.6,
      "exposure_proxy": 0.4,
      "mechanism": 0.0,
      "outcome": 0.0,
      "context_only": 0.0,
      "countercurrent": 0.0
    },
    "accountability_evidence_modifiers": {
      "A": 1.0,
      "B": 0.85,
      "C": 0.65,
      "WATCHLIST": 0.0
    },
    "accountability_mapping_modifiers": {
      "high": 1.0,
      "moderate": 0.75,
      "low": 0.5
    },
    "accountability_breadth_requirements": {
      "min_independent_clusters_per_side": 2,
      "require_impairment_signal": true
    }
  },
  "research_pipeline": [
    {
      "id": "gss_relationship_quality",
      "status": "pending_weighted_extraction",
      "candidate_variables": [
        "HAPMAR",
        "HAPCOHAB"
      ],
      "signal_role": "outcome",
      "domain": "embodied_connection",
      "evidence_tier": "A",
      "source_name": "General Social Survey, 2024 Release 3",
      "source_url": "https://gss.norc.org/get-the-data.html",
      "reason": "Requires WTSSPS-weighted extraction and a documented rule for combining married and cohabiting respondents. Raw codebook counts are intentionally not used as national estimates."
    },
    {
      "id": "gss_porn_frequency",
      "status": "pending_weighted_extraction",
      "candidate_variables": [
        "XMOVIEY"
      ],
      "signal_role": "exposure_proxy",
      "domain": "compulsive_novelty",
      "evidence_tier": "A",
      "source_name": "General Social Survey, 2024 Release 3",
      "source_url": "https://gss.norc.org/get-the-data.html",
      "reason": "Candidate thresholds include weekly-or-more and a graded frequency score. Frequency will remain an exposure proxy, not a diagnosis of problematic use."
    },
    {
      "id": "gss_sexual_frequency",
      "status": "analysis_before_scoring",
      "candidate_variables": [
        "SEXFREQ"
      ],
      "signal_role": "outcome",
      "domain": "embodied_connection",
      "evidence_tier": "A",
      "source_name": "General Social Survey, 2024 Release 3",
      "source_url": "https://gss.norc.org/get-the-data.html",
      "reason": "Sexual inactivity is not automatically dysfunction. Analyze by age and relationship status before deciding whether any aggregate belongs in the headline index."
    }
  ],
  "research_watchlist": [
    {
      "id": "fantasy_media_displacement",
      "label": "Fantasy-romance and erotic-fiction displacement",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "Sales or readership measure exposure, not impairment or displacement of real relationships."
    },
    {
      "id": "deceptive_self_presentation",
      "label": "Deceptive filters and strategic dating-profile presentation",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "Relevant to trust and mate-market distortion, but no clean recurring national series currently supports headline weight."
    },
    {
      "id": "breadcrumbing_benching",
      "label": "Breadcrumbing, benching, and attention extraction",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "Conceptually strong reciprocity failure; prevalence evidence is not yet nationally repeatable enough for scoring."
    },
    {
      "id": "dating_choice_overload",
      "label": "Catalogization and dating choice overload",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "National surveys and experiments support the mechanism, but no recurring impairment-sensitive national series currently earns score weight."
    },
    {
      "id": "relational_aggression",
      "label": "Relationship-specific relational aggression",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "Real behavioral literature, but adult pair-bond relevance and sex attribution are too heterogeneous for a clean dashboard metric."
    },
    {
      "id": "coparental_gatekeeping",
      "label": "Coparental gatekeeping",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "Family-cohesion relevance is high; causal interpretation and repeatable national measurement are not clean enough for scoring."
    },
    {
      "id": "financial_infidelity",
      "label": "Financial infidelity and secret relationship-relevant behavior",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "A clear reciprocity concern, but existing measurement is not yet suitable as a recurring national EHI series."
    },
    {
      "id": "parasocial_monetization",
      "label": "Paid parasocial and erotic attention markets",
      "evidence_tier": "WATCHLIST",
      "reason_not_scored": "Revenue and account counts do not establish personal impairment or displacement of embodied relationships."
    }
  ],
  "goon": {
    "mode": "live",
    "signal_kind": "stratified_timeseries",
    "method_version": "stratified-v2",
    "label": "The Gooning Index",
    "ticker": "GOON",
    "description": "One category-balanced daily digital-pressure signal derived from a private stratified basket and Tranco rank histories. Absolute popularity dominates; a smaller own-history trend term and conservative novelty/intensity/interaction/extremity weighting add resolution. The pressure line shows aggregate GOON movement; the muted ribbon visualizes the middle 50% of adjusted domain pressure. Higher is worse for Eros; individual domains and ranks are not published.",
    "source_name": "Tranco",
    "source_url": "https://tranco-list.eu/api_documentation",
    "last_updated": "2026-12-25T00:00:00Z",
    "basket_size": 21,
    "domains_reporting": 21,
    "categories_reporting": 4,
    "category_targets": {
      "mainstream_tube": {
        "label": "Mainstream tube/video",
        "share": 0.45
      },
      "illustrated_niche": {
        "label": "Illustrated fandom / niche",
        "share": 0.2
      },
      "hentai_animation": {
        "label": "Hentai / animation",
        "share": 0.15
      },
      "interactive": {
        "label": "Live / interactive",
        "share": 0.15
      }
    },
    "series": [
      {
        "timestamp": "2026-05-25T00:00:00Z",
        "open": 49.71,
        "high": 53.35,
        "low": 46.26,
        "close": 49.71,
        "value": 49.71,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-05-26T00:00:00Z",
        "open": 49.71,
        "high": 53.35,
        "low": 46.28,
        "close": 49.69,
        "value": 49.69,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-05-27T00:00:00Z",
        "open": 49.69,
        "high": 53.38,
        "low": 46.28,
        "close": 49.65,
        "value": 49.65,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-05-28T00:00:00Z",
        "open": 49.65,
        "high": 53.4,
        "low": 46.29,
        "close": 49.65,
        "value": 49.65,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-05-29T00:00:00Z",
        "open": 49.65,
        "high": 53.28,
        "low": 46.28,
        "close": 49.66,
        "value": 49.66,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-05-30T00:00:00Z",
        "open": 49.66,
        "high": 53.03,
        "low": 46.3,
        "close": 49.66,
        "value": 49.66,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-05-31T00:00:00Z",
        "open": 49.66,
        "high": 52.83,
        "low": 46.32,
        "close": 49.64,
        "value": 49.64,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-01T00:00:00Z",
        "open": 49.73,
        "high": 52.73,
        "low": 47.02,
        "close": 49.73,
        "value": 49.73,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-02T00:00:00Z",
        "open": 49.73,
        "high": 52.71,
        "low": 47.07,
        "close": 49.74,
        "value": 49.74,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-03T00:00:00Z",
        "open": 49.74,
        "high": 52.76,
        "low": 47.09,
        "close": 49.78,
        "value": 49.78,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-04T00:00:00Z",
        "open": 49.78,
        "high": 52.68,
        "low": 47.1,
        "close": 49.84,
        "value": 49.84,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-05T00:00:00Z",
        "open": 49.84,
        "high": 52.71,
        "low": 47.14,
        "close": 49.88,
        "value": 49.88,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-06T00:00:00Z",
        "open": 49.88,
        "high": 52.76,
        "low": 47.22,
        "close": 49.92,
        "value": 49.92,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-07T00:00:00Z",
        "open": 49.92,
        "high": 52.69,
        "low": 47.25,
        "close": 49.94,
        "value": 49.94,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-08T00:00:00Z",
        "open": 49.97,
        "high": 52.76,
        "low": 47.87,
        "close": 49.97,
        "value": 49.97,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-09T00:00:00Z",
        "open": 49.97,
        "high": 52.77,
        "low": 47.41,
        "close": 49.94,
        "value": 49.94,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-10T00:00:00Z",
        "open": 49.94,
        "high": 52.69,
        "low": 45.75,
        "close": 49.8,
        "value": 49.8,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-11T00:00:00Z",
        "open": 49.8,
        "high": 52.7,
        "low": 45.73,
        "close": 49.76,
        "value": 49.76,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-12T00:00:00Z",
        "open": 49.76,
        "high": 52.77,
        "low": 45.7,
        "close": 49.72,
        "value": 49.72,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-13T00:00:00Z",
        "open": 49.72,
        "high": 52.77,
        "low": 45.66,
        "close": 49.67,
        "value": 49.67,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-14T00:00:00Z",
        "open": 49.67,
        "high": 52.75,
        "low": 45.54,
        "close": 49.65,
        "value": 49.65,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-15T00:00:00Z",
        "open": 49.87,
        "high": 53.0,
        "low": 45.62,
        "close": 49.87,
        "value": 49.87,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-16T00:00:00Z",
        "open": 49.87,
        "high": 53.03,
        "low": 45.59,
        "close": 49.84,
        "value": 49.84,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-17T00:00:00Z",
        "open": 49.84,
        "high": 53.06,
        "low": 45.59,
        "close": 49.86,
        "value": 49.86,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-18T00:00:00Z",
        "open": 49.86,
        "high": 53.06,
        "low": 45.41,
        "close": 49.88,
        "value": 49.88,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-19T00:00:00Z",
        "open": 49.88,
        "high": 53.06,
        "low": 45.4,
        "close": 49.87,
        "value": 49.87,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-20T00:00:00Z",
        "open": 49.87,
        "high": 52.84,
        "low": 45.44,
        "close": 49.84,
        "value": 49.84,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-21T00:00:00Z",
        "open": 49.84,
        "high": 52.97,
        "low": 45.45,
        "close": 49.8,
        "value": 49.8,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-22T00:00:00Z",
        "open": 49.98,
        "high": 53.06,
        "low": 45.54,
        "close": 49.98,
        "value": 49.98,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-23T00:00:00Z",
        "open": 49.98,
        "high": 53.03,
        "low": 45.51,
        "close": 49.97,
        "value": 49.97,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-24T00:00:00Z",
        "open": 49.97,
        "high": 53.12,
        "low": 45.49,
        "close": 49.94,
        "value": 49.94,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-25T00:00:00Z",
        "open": 49.94,
        "high": 53.09,
        "low": 45.46,
        "close": 49.88,
        "value": 49.88,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-26T00:00:00Z",
        "open": 49.88,
        "high": 52.85,
        "low": 45.45,
        "close": 49.86,
        "value": 49.86,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-27T00:00:00Z",
        "open": 49.86,
        "high": 52.7,
        "low": 45.47,
        "close": 49.82,
        "value": 49.82,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-28T00:00:00Z",
        "open": 49.82,
        "high": 52.69,
        "low": 45.48,
        "close": 49.77,
        "value": 49.77,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-29T00:00:00Z",
        "open": 49.82,
        "high": 52.68,
        "low": 45.64,
        "close": 49.82,
        "value": 49.82,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-06-30T00:00:00Z",
        "open": 49.82,
        "high": 52.7,
        "low": 45.65,
        "close": 49.81,
        "value": 49.81,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-01T00:00:00Z",
        "open": 49.81,
        "high": 52.72,
        "low": 45.64,
        "close": 49.77,
        "value": 49.77,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-02T00:00:00Z",
        "open": 49.77,
        "high": 52.69,
        "low": 45.61,
        "close": 49.72,
        "value": 49.72,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-03T00:00:00Z",
        "open": 49.72,
        "high": 52.67,
        "low": 45.71,
        "close": 49.67,
        "value": 49.67,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-04T00:00:00Z",
        "open": 49.67,
        "high": 52.72,
        "low": 45.77,
        "close": 49.63,
        "value": 49.63,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-05T00:00:00Z",
        "open": 49.63,
        "high": 52.77,
        "low": 45.57,
        "close": 49.56,
        "value": 49.56,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-06T00:00:00Z",
        "open": 49.51,
        "high": 52.95,
        "low": 45.43,
        "close": 49.51,
        "value": 49.51,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-07T00:00:00Z",
        "open": 49.51,
        "high": 53.03,
        "low": 45.02,
        "close": 49.45,
        "value": 49.45,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-08T00:00:00Z",
        "open": 49.45,
        "high": 52.98,
        "low": 44.42,
        "close": 49.39,
        "value": 49.39,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-09T00:00:00Z",
        "open": 49.39,
        "high": 53.03,
        "low": 44.32,
        "close": 49.46,
        "value": 49.46,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-10T00:00:00Z",
        "open": 49.46,
        "high": 53.08,
        "low": 44.31,
        "close": 49.43,
        "value": 49.43,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-11T00:00:00Z",
        "open": 49.43,
        "high": 53.06,
        "low": 44.29,
        "close": 49.46,
        "value": 49.46,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-12T00:00:00Z",
        "open": 49.46,
        "high": 53.03,
        "low": 44.3,
        "close": 49.48,
        "value": 49.48,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-13T00:00:00Z",
        "open": 49.38,
        "high": 53.0,
        "low": 44.48,
        "close": 49.38,
        "value": 49.38,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-14T00:00:00Z",
        "open": 49.38,
        "high": 53.03,
        "low": 44.43,
        "close": 49.33,
        "value": 49.33,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-15T00:00:00Z",
        "open": 49.33,
        "high": 53.08,
        "low": 44.33,
        "close": 49.38,
        "value": 49.38,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-16T00:00:00Z",
        "open": 49.38,
        "high": 53.08,
        "low": 44.15,
        "close": 49.38,
        "value": 49.38,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-17T00:00:00Z",
        "open": 49.38,
        "high": 53.03,
        "low": 44.18,
        "close": 49.39,
        "value": 49.39,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-18T00:00:00Z",
        "open": 49.39,
        "high": 52.98,
        "low": 44.16,
        "close": 49.37,
        "value": 49.37,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-19T00:00:00Z",
        "open": 49.37,
        "high": 53.08,
        "low": 44.12,
        "close": 49.39,
        "value": 49.39,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-20T00:00:00Z",
        "open": 49.33,
        "high": 53.13,
        "low": 44.12,
        "close": 49.33,
        "value": 49.33,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-21T00:00:00Z",
        "open": 49.33,
        "high": 52.98,
        "low": 44.03,
        "close": 49.29,
        "value": 49.29,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-22T00:00:00Z",
        "open": 49.29,
        "high": 52.87,
        "low": 44.02,
        "close": 49.3,
        "value": 49.3,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-23T00:00:00Z",
        "open": 49.3,
        "high": 52.77,
        "low": 44.01,
        "close": 49.32,
        "value": 49.32,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-24T00:00:00Z",
        "open": 49.32,
        "high": 52.77,
        "low": 44.03,
        "close": 49.36,
        "value": 49.36,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-25T00:00:00Z",
        "open": 49.36,
        "high": 52.77,
        "low": 44.02,
        "close": 49.44,
        "value": 49.44,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-26T00:00:00Z",
        "open": 49.44,
        "high": 52.8,
        "low": 44.0,
        "close": 49.49,
        "value": 49.49,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-27T00:00:00Z",
        "open": 49.5,
        "high": 52.98,
        "low": 44.0,
        "close": 49.5,
        "value": 49.5,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-28T00:00:00Z",
        "open": 49.5,
        "high": 52.83,
        "low": 44.01,
        "close": 49.49,
        "value": 49.49,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-29T00:00:00Z",
        "open": 49.49,
        "high": 52.83,
        "low": 43.97,
        "close": 49.5,
        "value": 49.5,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-30T00:00:00Z",
        "open": 49.5,
        "high": 52.83,
        "low": 43.99,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-07-31T00:00:00Z",
        "open": 49.53,
        "high": 52.85,
        "low": 43.98,
        "close": 49.52,
        "value": 49.52,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-01T00:00:00Z",
        "open": 49.52,
        "high": 52.88,
        "low": 43.97,
        "close": 49.55,
        "value": 49.55,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-02T00:00:00Z",
        "open": 49.55,
        "high": 52.9,
        "low": 43.96,
        "close": 49.6,
        "value": 49.6,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-03T00:00:00Z",
        "open": 49.56,
        "high": 53.2,
        "low": 43.95,
        "close": 49.56,
        "value": 49.56,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-04T00:00:00Z",
        "open": 49.56,
        "high": 53.16,
        "low": 43.94,
        "close": 49.56,
        "value": 49.56,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-05T00:00:00Z",
        "open": 49.56,
        "high": 53.16,
        "low": 44.03,
        "close": 49.54,
        "value": 49.54,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-06T00:00:00Z",
        "open": 49.54,
        "high": 53.01,
        "low": 44.08,
        "close": 49.56,
        "value": 49.56,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-07T00:00:00Z",
        "open": 49.56,
        "high": 53.08,
        "low": 44.08,
        "close": 49.6,
        "value": 49.6,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-08T00:00:00Z",
        "open": 49.6,
        "high": 53.03,
        "low": 44.05,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-09T00:00:00Z",
        "open": 49.53,
        "high": 52.93,
        "low": 44.07,
        "close": 49.64,
        "value": 49.64,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-10T00:00:00Z",
        "open": 49.71,
        "high": 53.07,
        "low": 44.04,
        "close": 49.71,
        "value": 49.71,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-11T00:00:00Z",
        "open": 49.71,
        "high": 53.02,
        "low": 43.98,
        "close": 49.68,
        "value": 49.68,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-12T00:00:00Z",
        "open": 49.68,
        "high": 52.99,
        "low": 43.74,
        "close": 49.72,
        "value": 49.72,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-13T00:00:00Z",
        "open": 49.72,
        "high": 53.01,
        "low": 43.65,
        "close": 49.75,
        "value": 49.75,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-14T00:00:00Z",
        "open": 49.75,
        "high": 53.02,
        "low": 43.55,
        "close": 49.75,
        "value": 49.75,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-15T00:00:00Z",
        "open": 49.75,
        "high": 52.99,
        "low": 43.49,
        "close": 49.69,
        "value": 49.69,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-16T00:00:00Z",
        "open": 49.69,
        "high": 52.99,
        "low": 43.42,
        "close": 49.68,
        "value": 49.68,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-17T00:00:00Z",
        "open": 49.79,
        "high": 53.17,
        "low": 43.54,
        "close": 49.79,
        "value": 49.79,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-18T00:00:00Z",
        "open": 49.79,
        "high": 53.2,
        "low": 43.5,
        "close": 49.76,
        "value": 49.76,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-19T00:00:00Z",
        "open": 49.76,
        "high": 53.17,
        "low": 43.43,
        "close": 49.8,
        "value": 49.8,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-20T00:00:00Z",
        "open": 49.8,
        "high": 53.04,
        "low": 43.39,
        "close": 49.79,
        "value": 49.79,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-21T00:00:00Z",
        "open": 49.79,
        "high": 52.94,
        "low": 43.36,
        "close": 49.78,
        "value": 49.78,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-22T00:00:00Z",
        "open": 49.78,
        "high": 53.1,
        "low": 43.29,
        "close": 49.75,
        "value": 49.75,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-23T00:00:00Z",
        "open": 49.75,
        "high": 52.97,
        "low": 43.3,
        "close": 49.77,
        "value": 49.77,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-24T00:00:00Z",
        "open": 49.81,
        "high": 53.08,
        "low": 43.27,
        "close": 49.81,
        "value": 49.81,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-25T00:00:00Z",
        "open": 49.81,
        "high": 52.95,
        "low": 43.3,
        "close": 49.81,
        "value": 49.81,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-26T00:00:00Z",
        "open": 49.81,
        "high": 52.95,
        "low": 43.31,
        "close": 49.79,
        "value": 49.79,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-27T00:00:00Z",
        "open": 49.79,
        "high": 52.95,
        "low": 43.33,
        "close": 49.81,
        "value": 49.81,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-28T00:00:00Z",
        "open": 49.81,
        "high": 52.92,
        "low": 43.35,
        "close": 49.76,
        "value": 49.76,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-29T00:00:00Z",
        "open": 49.76,
        "high": 52.92,
        "low": 43.38,
        "close": 49.76,
        "value": 49.76,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-30T00:00:00Z",
        "open": 49.76,
        "high": 53.02,
        "low": 43.39,
        "close": 49.86,
        "value": 49.86,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-08-31T00:00:00Z",
        "open": 49.93,
        "high": 53.03,
        "low": 43.62,
        "close": 49.93,
        "value": 49.93,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-01T00:00:00Z",
        "open": 49.93,
        "high": 52.94,
        "low": 43.59,
        "close": 49.9,
        "value": 49.9,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-02T00:00:00Z",
        "open": 49.9,
        "high": 52.9,
        "low": 43.66,
        "close": 49.89,
        "value": 49.89,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-03T00:00:00Z",
        "open": 49.89,
        "high": 52.89,
        "low": 43.69,
        "close": 49.85,
        "value": 49.85,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-04T00:00:00Z",
        "open": 49.85,
        "high": 52.79,
        "low": 43.73,
        "close": 49.86,
        "value": 49.86,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-05T00:00:00Z",
        "open": 49.86,
        "high": 52.81,
        "low": 43.73,
        "close": 49.81,
        "value": 49.81,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-06T00:00:00Z",
        "open": 49.81,
        "high": 52.79,
        "low": 43.95,
        "close": 49.82,
        "value": 49.82,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-07T00:00:00Z",
        "open": 49.93,
        "high": 52.67,
        "low": 44.18,
        "close": 49.93,
        "value": 49.93,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-08T00:00:00Z",
        "open": 49.93,
        "high": 52.64,
        "low": 44.13,
        "close": 49.88,
        "value": 49.88,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-09T00:00:00Z",
        "open": 49.88,
        "high": 52.68,
        "low": 44.03,
        "close": 49.78,
        "value": 49.78,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-10T00:00:00Z",
        "open": 49.78,
        "high": 52.68,
        "low": 43.97,
        "close": 49.75,
        "value": 49.75,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-11T00:00:00Z",
        "open": 49.75,
        "high": 52.68,
        "low": 44.04,
        "close": 49.68,
        "value": 49.68,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-12T00:00:00Z",
        "open": 49.68,
        "high": 52.62,
        "low": 44.14,
        "close": 49.62,
        "value": 49.62,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-13T00:00:00Z",
        "open": 49.62,
        "high": 52.56,
        "low": 44.19,
        "close": 49.57,
        "value": 49.57,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-14T00:00:00Z",
        "open": 49.66,
        "high": 52.76,
        "low": 44.25,
        "close": 49.66,
        "value": 49.66,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-15T00:00:00Z",
        "open": 49.66,
        "high": 52.7,
        "low": 44.13,
        "close": 49.66,
        "value": 49.66,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-16T00:00:00Z",
        "open": 49.66,
        "high": 52.68,
        "low": 44.04,
        "close": 49.54,
        "value": 49.54,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-17T00:00:00Z",
        "open": 49.54,
        "high": 52.7,
        "low": 44.02,
        "close": 49.58,
        "value": 49.58,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-18T00:00:00Z",
        "open": 49.58,
        "high": 52.67,
        "low": 44.06,
        "close": 49.49,
        "value": 49.49,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-19T00:00:00Z",
        "open": 49.49,
        "high": 52.65,
        "low": 44.11,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-20T00:00:00Z",
        "open": 49.53,
        "high": 52.68,
        "low": 44.14,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-21T00:00:00Z",
        "open": 49.5,
        "high": 52.59,
        "low": 44.12,
        "close": 49.5,
        "value": 49.5,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-22T00:00:00Z",
        "open": 49.5,
        "high": 52.55,
        "low": 44.13,
        "close": 49.47,
        "value": 49.47,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-23T00:00:00Z",
        "open": 49.47,
        "high": 52.6,
        "low": 44.14,
        "close": 49.49,
        "value": 49.49,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-24T00:00:00Z",
        "open": 49.49,
        "high": 52.62,
        "low": 44.12,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-25T00:00:00Z",
        "open": 49.53,
        "high": 52.67,
        "low": 44.06,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-26T00:00:00Z",
        "open": 49.53,
        "high": 52.67,
        "low": 44.05,
        "close": 49.63,
        "value": 49.63,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-27T00:00:00Z",
        "open": 49.63,
        "high": 52.63,
        "low": 44.04,
        "close": 49.63,
        "value": 49.63,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-28T00:00:00Z",
        "open": 49.63,
        "high": 52.77,
        "low": 44.05,
        "close": 49.63,
        "value": 49.63,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-29T00:00:00Z",
        "open": 49.63,
        "high": 52.69,
        "low": 44.04,
        "close": 49.57,
        "value": 49.57,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-09-30T00:00:00Z",
        "open": 49.57,
        "high": 52.65,
        "low": 44.14,
        "close": 49.56,
        "value": 49.56,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-01T00:00:00Z",
        "open": 49.56,
        "high": 52.71,
        "low": 44.12,
        "close": 49.58,
        "value": 49.58,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-02T00:00:00Z",
        "open": 49.58,
        "high": 52.66,
        "low": 44.11,
        "close": 49.57,
        "value": 49.57,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-03T00:00:00Z",
        "open": 49.57,
        "high": 52.66,
        "low": 44.08,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-04T00:00:00Z",
        "open": 49.53,
        "high": 52.63,
        "low": 44.06,
        "close": 49.48,
        "value": 49.48,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-05T00:00:00Z",
        "open": 49.47,
        "high": 52.55,
        "low": 44.16,
        "close": 49.47,
        "value": 49.47,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-06T00:00:00Z",
        "open": 49.47,
        "high": 52.53,
        "low": 44.16,
        "close": 49.46,
        "value": 49.46,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-07T00:00:00Z",
        "open": 49.46,
        "high": 52.53,
        "low": 44.18,
        "close": 49.47,
        "value": 49.47,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-08T00:00:00Z",
        "open": 49.47,
        "high": 52.5,
        "low": 44.19,
        "close": 49.4,
        "value": 49.4,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-09T00:00:00Z",
        "open": 49.4,
        "high": 52.53,
        "low": 44.18,
        "close": 49.4,
        "value": 49.4,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-10T00:00:00Z",
        "open": 49.4,
        "high": 52.48,
        "low": 44.2,
        "close": 49.38,
        "value": 49.38,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-11T00:00:00Z",
        "open": 49.38,
        "high": 52.55,
        "low": 44.2,
        "close": 49.4,
        "value": 49.4,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-12T00:00:00Z",
        "open": 49.3,
        "high": 52.62,
        "low": 44.21,
        "close": 49.3,
        "value": 49.3,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-13T00:00:00Z",
        "open": 49.3,
        "high": 52.61,
        "low": 44.24,
        "close": 49.35,
        "value": 49.35,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-14T00:00:00Z",
        "open": 49.35,
        "high": 52.72,
        "low": 44.19,
        "close": 49.37,
        "value": 49.37,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-15T00:00:00Z",
        "open": 49.37,
        "high": 52.71,
        "low": 44.07,
        "close": 49.36,
        "value": 49.36,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-16T00:00:00Z",
        "open": 49.36,
        "high": 52.72,
        "low": 44.11,
        "close": 49.35,
        "value": 49.35,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-17T00:00:00Z",
        "open": 49.35,
        "high": 52.71,
        "low": 44.18,
        "close": 49.33,
        "value": 49.33,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-18T00:00:00Z",
        "open": 49.33,
        "high": 52.72,
        "low": 44.21,
        "close": 49.31,
        "value": 49.31,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-19T00:00:00Z",
        "open": 49.35,
        "high": 52.73,
        "low": 44.1,
        "close": 49.35,
        "value": 49.35,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-20T00:00:00Z",
        "open": 49.35,
        "high": 52.73,
        "low": 44.01,
        "close": 49.33,
        "value": 49.33,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-21T00:00:00Z",
        "open": 49.33,
        "high": 52.76,
        "low": 43.95,
        "close": 49.36,
        "value": 49.36,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-22T00:00:00Z",
        "open": 49.36,
        "high": 52.78,
        "low": 43.96,
        "close": 49.32,
        "value": 49.32,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-23T00:00:00Z",
        "open": 49.32,
        "high": 52.79,
        "low": 43.95,
        "close": 49.31,
        "value": 49.31,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-24T00:00:00Z",
        "open": 49.31,
        "high": 52.79,
        "low": 43.96,
        "close": 49.33,
        "value": 49.33,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-25T00:00:00Z",
        "open": 49.33,
        "high": 52.78,
        "low": 43.99,
        "close": 49.32,
        "value": 49.32,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-26T00:00:00Z",
        "open": 49.32,
        "high": 52.74,
        "low": 43.96,
        "close": 49.32,
        "value": 49.32,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-27T00:00:00Z",
        "open": 49.32,
        "high": 52.74,
        "low": 43.97,
        "close": 49.31,
        "value": 49.31,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-28T00:00:00Z",
        "open": 49.31,
        "high": 52.77,
        "low": 43.96,
        "close": 49.32,
        "value": 49.32,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-29T00:00:00Z",
        "open": 49.32,
        "high": 52.79,
        "low": 43.98,
        "close": 49.33,
        "value": 49.33,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-30T00:00:00Z",
        "open": 49.33,
        "high": 52.72,
        "low": 43.94,
        "close": 49.36,
        "value": 49.36,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-10-31T00:00:00Z",
        "open": 49.36,
        "high": 52.69,
        "low": 43.96,
        "close": 49.36,
        "value": 49.36,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-01T00:00:00Z",
        "open": 49.36,
        "high": 52.71,
        "low": 43.96,
        "close": 49.43,
        "value": 49.43,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-02T00:00:00Z",
        "open": 49.48,
        "high": 52.73,
        "low": 43.95,
        "close": 49.48,
        "value": 49.48,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-03T00:00:00Z",
        "open": 49.48,
        "high": 52.7,
        "low": 43.98,
        "close": 49.48,
        "value": 49.48,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-04T00:00:00Z",
        "open": 49.48,
        "high": 52.68,
        "low": 44.12,
        "close": 49.47,
        "value": 49.47,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-05T00:00:00Z",
        "open": 49.47,
        "high": 52.72,
        "low": 44.15,
        "close": 49.47,
        "value": 49.47,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-06T00:00:00Z",
        "open": 49.47,
        "high": 52.67,
        "low": 44.15,
        "close": 49.47,
        "value": 49.47,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-07T00:00:00Z",
        "open": 49.47,
        "high": 52.64,
        "low": 44.15,
        "close": 49.43,
        "value": 49.43,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-08T00:00:00Z",
        "open": 49.43,
        "high": 52.7,
        "low": 44.25,
        "close": 49.45,
        "value": 49.45,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-09T00:00:00Z",
        "open": 49.43,
        "high": 52.69,
        "low": 44.29,
        "close": 49.43,
        "value": 49.43,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-10T00:00:00Z",
        "open": 49.43,
        "high": 52.66,
        "low": 44.35,
        "close": 49.4,
        "value": 49.4,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-11T00:00:00Z",
        "open": 49.4,
        "high": 52.69,
        "low": 44.4,
        "close": 49.39,
        "value": 49.39,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-12T00:00:00Z",
        "open": 49.39,
        "high": 52.69,
        "low": 44.41,
        "close": 49.39,
        "value": 49.39,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-13T00:00:00Z",
        "open": 49.39,
        "high": 52.68,
        "low": 44.31,
        "close": 49.38,
        "value": 49.38,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-14T00:00:00Z",
        "open": 49.38,
        "high": 52.76,
        "low": 44.21,
        "close": 49.37,
        "value": 49.37,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-15T00:00:00Z",
        "open": 49.37,
        "high": 52.77,
        "low": 44.21,
        "close": 49.44,
        "value": 49.44,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-16T00:00:00Z",
        "open": 49.4,
        "high": 52.8,
        "low": 44.2,
        "close": 49.4,
        "value": 49.4,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-17T00:00:00Z",
        "open": 49.4,
        "high": 52.86,
        "low": 44.17,
        "close": 49.43,
        "value": 49.43,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-18T00:00:00Z",
        "open": 49.43,
        "high": 52.89,
        "low": 44.03,
        "close": 49.42,
        "value": 49.42,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-19T00:00:00Z",
        "open": 49.42,
        "high": 52.83,
        "low": 44.02,
        "close": 49.51,
        "value": 49.51,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-20T00:00:00Z",
        "open": 49.51,
        "high": 52.85,
        "low": 43.99,
        "close": 49.48,
        "value": 49.48,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-21T00:00:00Z",
        "open": 49.48,
        "high": 52.83,
        "low": 43.98,
        "close": 49.47,
        "value": 49.47,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-22T00:00:00Z",
        "open": 49.47,
        "high": 52.86,
        "low": 44.0,
        "close": 49.54,
        "value": 49.54,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-23T00:00:00Z",
        "open": 49.54,
        "high": 52.89,
        "low": 44.01,
        "close": 49.59,
        "value": 49.59,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-24T00:00:00Z",
        "open": 49.59,
        "high": 52.91,
        "low": 44.03,
        "close": 49.65,
        "value": 49.65,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-25T00:00:00Z",
        "open": 49.65,
        "high": 52.91,
        "low": 44.0,
        "close": 49.62,
        "value": 49.62,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-26T00:00:00Z",
        "open": 49.62,
        "high": 52.94,
        "low": 43.97,
        "close": 49.62,
        "value": 49.62,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-27T00:00:00Z",
        "open": 49.62,
        "high": 52.96,
        "low": 43.98,
        "close": 49.61,
        "value": 49.61,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-28T00:00:00Z",
        "open": 49.61,
        "high": 52.87,
        "low": 43.97,
        "close": 49.61,
        "value": 49.61,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-29T00:00:00Z",
        "open": 49.61,
        "high": 52.75,
        "low": 43.98,
        "close": 49.62,
        "value": 49.62,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-11-30T00:00:00Z",
        "open": 49.62,
        "high": 52.69,
        "low": 44.04,
        "close": 49.58,
        "value": 49.58,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-01T00:00:00Z",
        "open": 49.58,
        "high": 52.72,
        "low": 44.01,
        "close": 49.53,
        "value": 49.53,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-02T00:00:00Z",
        "open": 49.53,
        "high": 52.69,
        "low": 43.92,
        "close": 49.48,
        "value": 49.48,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-03T00:00:00Z",
        "open": 49.48,
        "high": 52.8,
        "low": 43.86,
        "close": 49.42,
        "value": 49.42,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-04T00:00:00Z",
        "open": 49.42,
        "high": 52.78,
        "low": 43.97,
        "close": 49.37,
        "value": 49.37,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-05T00:00:00Z",
        "open": 49.37,
        "high": 52.73,
        "low": 43.93,
        "close": 49.33,
        "value": 49.33,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-06T00:00:00Z",
        "open": 49.33,
        "high": 52.65,
        "low": 43.96,
        "close": 49.25,
        "value": 49.25,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-07T00:00:00Z",
        "open": 49.25,
        "high": 52.62,
        "low": 43.96,
        "close": 49.2,
        "value": 49.2,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-08T00:00:00Z",
        "open": 49.2,
        "high": 52.59,
        "low": 43.97,
        "close": 49.18,
        "value": 49.18,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-09T00:00:00Z",
        "open": 49.18,
        "high": 52.57,
        "low": 44.05,
        "close": 49.18,
        "value": 49.18,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-10T00:00:00Z",
        "open": 49.18,
        "high": 52.54,
        "low": 44.05,
        "close": 49.13,
        "value": 49.13,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-11T00:00:00Z",
        "open": 49.13,
        "high": 52.51,
        "low": 44.11,
        "close": 49.15,
        "value": 49.15,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-12T00:00:00Z",
        "open": 49.15,
        "high": 52.55,
        "low": 44.2,
        "close": 49.17,
        "value": 49.17,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-13T00:00:00Z",
        "open": 49.17,
        "high": 52.47,
        "low": 44.22,
        "close": 49.15,
        "value": 49.15,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-14T00:00:00Z",
        "open": 49.15,
        "high": 52.51,
        "low": 44.23,
        "close": 49.14,
        "value": 49.14,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-15T00:00:00Z",
        "open": 49.14,
        "high": 52.44,
        "low": 44.15,
        "close": 49.14,
        "value": 49.14,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-16T00:00:00Z",
        "open": 49.14,
        "high": 52.43,
        "low": 44.16,
        "close": 49.11,
        "value": 49.11,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-17T00:00:00Z",
        "open": 49.11,
        "high": 52.43,
        "low": 44.18,
        "close": 49.14,
        "value": 49.14,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-18T00:00:00Z",
        "open": 49.14,
        "high": 52.46,
        "low": 44.22,
        "close": 49.15,
        "value": 49.15,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-19T00:00:00Z",
        "open": 49.15,
        "high": 52.44,
        "low": 44.24,
        "close": 49.16,
        "value": 49.16,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-20T00:00:00Z",
        "open": 49.16,
        "high": 52.49,
        "low": 44.25,
        "close": 49.2,
        "value": 49.2,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-21T00:00:00Z",
        "open": 49.2,
        "high": 52.49,
        "low": 44.22,
        "close": 49.17,
        "value": 49.17,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-22T00:00:00Z",
        "open": 49.17,
        "high": 52.52,
        "low": 44.22,
        "close": 49.19,
        "value": 49.19,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-23T00:00:00Z",
        "open": 49.19,
        "high": 52.57,
        "low": 44.24,
        "close": 49.18,
        "value": 49.18,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-24T00:00:00Z",
        "open": 49.18,
        "high": 52.55,
        "low": 44.27,
        "close": 49.19,
        "value": 49.19,
        "coverage": 21,
        "category_coverage": 4
      },
      {
        "timestamp": "2026-12-25T00:00:00Z",
        "open": 49.19,
        "high": 52.55,
        "low": 44.3,
        "close": 49.19,
        "value": 49.19,
        "coverage": 21,
        "category_coverage": 4
      }
    ],
    "value": 49.2,
    "change_24h": 0.0
  },
  "refresh_errors": [
    "CDC marriage rate: HTTP Error 403: Forbidden",
    "CDC fertility rate: HTTP Error 403: Forbidden"
  ],
  "correlation_firewall": {
    "method_version": "proportional-cluster-cap-v1",
    "clusters": {
      "ai_substitution": {
        "raw_weight": 2.1,
        "cap": 1.5,
        "scale": 0.7143
      },
      "dating_boundary_failure": {
        "raw_weight": 0.9,
        "cap": 1.0,
        "scale": 1.0
      },
      "embodied_partnership": {
        "raw_weight": 1.5,
        "cap": 1.5,
        "scale": 1.0
      },
      "family_formation": {
        "raw_weight": 2.1,
        "cap": 2.0,
        "scale": 0.9524
      },
      "marriage_orientation": {
        "raw_weight": 2.2,
        "cap": 1.5,
        "scale": 0.6818
      },
      "social_withdrawal": {
        "raw_weight": 2.1,
        "cap": 1.6,
        "scale": 0.7619
      }
    }
  },
  "index": 32.4,
  "group_scores": {
    "Embodied connection": 40.7,
    "Synthetic substitution": 15.5,
    "Generativity": 34.7,
    "Relational reciprocity": 30.0
  },
  "accountability_meter": {
    "gooner": 58.4,
    "femoid": 41.6,
    "gooner_severity": 72.2,
    "femoid_severity": 51.4,
    "gooner_capacity": 1.2518,
    "femoid_capacity": 0.1565,
    "raw_directional_pressure": 221.52,
    "adjusted_directional_pressure": 98.44,
    "total_ehi_pressure": 608.58,
    "coverage_pct": 36.4,
    "adjusted_coverage_pct": 16.2,
    "comparison_status": "provisional",
    "status_note": "PROVISIONAL \u00b7 evidence basket underfilled (FEMOID: 1 independent cluster, no impairment signal).",
    "evidence_breadth": {
      "gooner": {
        "independent_clusters": 3,
        "clusters": [
          "ai_substitution",
          "dating_boundary_failure",
          "marriage_orientation"
        ],
        "has_impairment_signal": true,
        "sufficient": true
      },
      "femoid": {
        "independent_clusters": 1,
        "clusters": [
          "marriage_orientation"
        ],
        "has_impairment_signal": false,
        "sufficient": false
      }
    },
    "method_version": "side-normalized-severity-v1",
    "note": "Disclaimer: some bitches be goonin, and some dudes be shallow AF.",
    "coverage_note": "Only behavior-attributable signals vote here; EHI outcomes stay neutral.",
    "contributors": [
      {
        "metric_id": "unwanted_sexual_content_online_dating",
        "label": "Online daters receiving unwanted sexually explicit content",
        "score": 30.0,
        "severity_pct": 70.0,
        "effective_weight": 0.9,
        "accountability_weight": 0.765,
        "role_modifier": 1.0,
        "evidence_modifier": 0.85,
        "mapping_modifier": 1.0,
        "gooner_pressure": 53.55,
        "femoid_pressure": 0.0,
        "signal_role": "impairment",
        "evidence_tier": "B",
        "mapping_confidence": "high",
        "correlation_cluster": "dating_boundary_failure",
        "rationale": "Unsolicited sexual content is mapped to desire severed from reciprocal relationship. The bucket describes the behavior, not the sex of the actor."
      },
      {
        "metric_id": "marriage_expectation_12th",
        "label": "12th graders expecting to marry someday",
        "score": 48.6,
        "severity_pct": 51.4,
        "effective_weight": 0.6818,
        "accountability_weight": 0.2608,
        "role_modifier": 0.6,
        "evidence_modifier": 0.85,
        "mapping_modifier": 0.75,
        "gooner_pressure": 5.36,
        "femoid_pressure": 8.04,
        "signal_role": "orientation",
        "evidence_tier": "B",
        "mapping_confidence": "moderate",
        "correlation_cluster": "marriage_orientation",
        "rationale": "Orientation signal with a reported sex gap: 2023 negative pressure is split from 26% of boys versus 39% of girls not saying they expect to marry. This is a directional proxy, not a blame allocation."
      },
      {
        "metric_id": "ai_companion_monthly",
        "label": "Teens using AI companions at least monthly",
        "score": 13.3,
        "severity_pct": 86.7,
        "effective_weight": 0.7857,
        "accountability_weight": 0.2004,
        "role_modifier": 0.4,
        "evidence_modifier": 0.85,
        "mapping_modifier": 0.75,
        "gooner_pressure": 17.37,
        "femoid_pressure": 0.0,
        "signal_role": "exposure_proxy",
        "evidence_tier": "B",
        "mapping_confidence": "moderate",
        "correlation_cluster": "ai_substitution",
        "rationale": "Synthetic relational substitution is mapped to the GOONER behavioral archetype regardless of user sex."
      },
      {
        "metric_id": "ai_equal_satisfaction",
        "label": "Teens rating AI companion talk as equally or more satisfying than real friends",
        "score": 22.5,
        "severity_pct": 77.5,
        "effective_weight": 0.7143,
        "accountability_weight": 0.1821,
        "role_modifier": 0.4,
        "evidence_modifier": 0.85,
        "mapping_modifier": 0.75,
        "gooner_pressure": 14.12,
        "femoid_pressure": 0.0,
        "signal_role": "exposure_proxy",
        "evidence_tier": "B",
        "mapping_confidence": "moderate",
        "correlation_cluster": "ai_substitution",
        "rationale": "Synthetic relational substitution is mapped to the GOONER behavioral archetype regardless of user sex."
      }
    ]
  },
  "advice": {
    "engine_note": "Actions are selected from current index signals; evidence links support the behavioral rationale, not the metaphysical interpretation.",
    "men": [
      {
        "priority": 84.7,
        "title": "LEAVE THE CAVE.",
        "action": "Put two recurring, in-person social commitments on your calendar. Screens do not count.",
        "why": "46% of teens report being online almost constantly; 52% use AI companions at least monthly, and 31% rate those conversations as equally or more satisfying than talk with real friends.",
        "evidence_note": "Large meta-analyses link stronger social relationships with substantially better survival and health outcomes. The practical move is boring and powerful: create recurring embodied contact.",
        "sources": [
          {
            "label": "Meta-analysis: social relationships & mortality",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2910600/"
          },
          {
            "label": "Index source: teen AI companions",
            "url": "https://www.commonsensemedia.org/research/talk-trust-and-trade-offs-how-and-why-teens-use-ai-companions"
          }
        ]
      },
      {
        "priority": 84.5,
        "title": "STOP GOONING.",
        "action": "If porn is replacing sex, courtship, sleep, work, or your ability to want an ordinary woman, kill the loop.",
        "why": "Synthetic substitution scores 15.5/100. The countercurrent metric also finds 60% of young men favor harder access to online porn.",
        "evidence_note": "The clean claim is not \u201cporn automatically causes ED.\u201d A meta-analysis found pornography use associated with lower interpersonal satisfaction, with significant sex-stratified results for men; problematic use is also studied separately from ordinary use.",
        "sources": [
          {
            "label": "Meta-analysis: pornography & satisfaction",
            "url": "https://academic.oup.com/hcr/article-abstract/43/3/315/4670699"
          },
          {
            "label": "Study: problematic porn use & ED",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8569536/"
          }
        ]
      }
    ],
    "women": [
      {
        "priority": 66.5,
        "title": "STOP SHOPPING. START CHOOSING.",
        "action": "Cap the swipe session. Give one plausible man a real conversation or date before reopening the catalogue.",
        "why": "Embodied connection scores 40.7/100, while 69% of unmarried young adults still say they want marriage. Desire for union is surviving better than actual connection.",
        "evidence_note": "Online-dating experiments found that repeated profile evaluation can create a rejection mind-set; in one consequential study, women\u2019s match probability fell as the task progressed.",
        "sources": [
          {
            "label": "Experiments: rejection mind-set in online dating",
            "url": "https://journals.sagepub.com/doi/10.1177/1948550619866189"
          },
          {
            "label": "Experiment: excessive partner availability",
            "url": "https://www.sciencedirect.com/science/article/pii/S0747563221003009"
          }
        ]
      },
      {
        "priority": 60.5,
        "title": "DATE CHARACTER, NOT DANGER.",
        "action": "Charisma is not character. Watch how he handles frustration, boundaries, responsibility, and boring Tuesdays.",
        "why": "Embodied connection scores 40.7/100 and generativity 34.7/100. The index is weak where durable pair-bonding and life-building should show up.",
        "evidence_note": "Couple research links Dark Triad traits with relationship satisfaction outcomes, while longitudinal work finds perceived partner responsiveness\u2014feeling understood, valued, and cared for\u2014predicts later eudaimonic well-being.",
        "sources": [
          {
            "label": "Couple study: Dark Triad & relationship satisfaction",
            "url": "https://pubmed.ncbi.nlm.nih.gov/37288559/"
          },
          {
            "label": "Longitudinal study: partner responsiveness & well-being",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5458635/"
          }
        ]
      }
    ]
  },
  "ehi_history": [
    {
      "timestamp": "2015-07-01T00:00:00Z",
      "value": 50.8,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 33.46,
        "us_total_fertility_rate": 1.843,
        "marriage_rate": 6.9,
        "almost_constant_online": 24.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2016-07-01T00:00:00Z",
      "value": 46.6,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 32.95,
        "us_total_fertility_rate": 1.821,
        "marriage_rate": 7.0,
        "almost_constant_online": 31.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2017-07-01T00:00:00Z",
      "value": 41.8,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 33.05,
        "us_total_fertility_rate": 1.766,
        "marriage_rate": 6.9,
        "almost_constant_online": 38.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2018-07-01T00:00:00Z",
      "value": 37.0,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 33.51,
        "us_total_fertility_rate": 1.73,
        "marriage_rate": 6.5,
        "almost_constant_online": 45.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2019-07-01T00:00:00Z",
      "value": 34.8,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 33.54,
        "us_total_fertility_rate": 1.706,
        "marriage_rate": 6.1,
        "almost_constant_online": 45.25
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2020-07-01T00:00:00Z",
      "value": 30.9,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 34.5,
        "us_total_fertility_rate": 1.641,
        "marriage_rate": 5.1,
        "almost_constant_online": 45.5
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2021-07-01T00:00:00Z",
      "value": 36.4,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 35.46,
        "us_total_fertility_rate": 1.664,
        "marriage_rate": 6.0,
        "almost_constant_online": 45.75
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2022-07-01T00:00:00Z",
      "value": 37.9,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 36.03,
        "us_total_fertility_rate": 1.657,
        "marriage_rate": 6.2,
        "almost_constant_online": 46.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2023-07-01T00:00:00Z",
      "value": 36.3,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 35.91,
        "us_total_fertility_rate": 1.617,
        "marriage_rate": 6.1,
        "almost_constant_online": 46.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2024-07-01T00:00:00Z",
      "value": 35.5,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 35.31,
        "us_total_fertility_rate": 1.627,
        "marriage_rate": 6.1,
        "almost_constant_online": 46.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2025-07-01T00:00:00Z",
      "value": 36.8,
      "kind": "backcast",
      "coverage": 1.0,
      "components": [
        "young_adult_partnered_pct",
        "us_total_fertility_rate",
        "marriage_rate",
        "almost_constant_online"
      ],
      "component_values": {
        "young_adult_partnered_pct": 34.46,
        "us_total_fertility_rate": 1.627,
        "marriage_rate": 6.1,
        "almost_constant_online": 40.0
      },
      "method_version": "ehi-backcast-v1"
    },
    {
      "timestamp": "2026-07-05T23:11:20.721283+00:00",
      "value": 33.5,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v1"
    },
    {
      "timestamp": "2026-07-06T23:39:37.124237+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-07T17:01:13.483455+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-08T16:07:00.412941+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-09T17:09:04.482740+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-10T16:36:48.769368+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-11T11:35:14.785255+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-12T11:47:40.872857+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-13T17:01:23.981762+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-14T12:51:45.352694+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-15T12:58:35.187844+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-16T13:08:08.914297+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-17T12:45:06.964510+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-18T11:36:46.505849+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-19T11:45:41.575403+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-20T15:32:42.438390+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-21T13:06:10.849640+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-22T13:12:43.067072+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-23T15:35:48.036739+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-24T13:09:02.455847+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-25T12:07:25.177866+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-26T11:57:07.223621+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-27T16:38:50.795581+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-28T16:12:27.888397+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-29T15:36:24.182933+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-30T15:35:17.509717+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-07-31T15:49:40.387001+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-01T11:53:41.164534+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-02T11:48:36.104637+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-03T17:00:07.484281+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-04T16:24:13.537432+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-05T15:52:08.536270+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-06T10:57:18.842180+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-07T09:17:57.487087+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-08T09:04:18.383458+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-09T09:05:55.649466+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-10T09:52:04.317096+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-11T09:16:49.511548+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-12T09:34:13.207922+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-13T09:35:56.815051+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-14T09:29:51.596709+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-15T08:47:58.571566+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-16T08:50:34.230055+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-17T09:03:47.273417+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-18T08:56:11.004466+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-19T08:57:22.597715+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-20T08:58:54.264193+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-21T09:01:12.679210+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-22T08:50:50.532837+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-23T08:51:52.556348+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-24T09:07:37.094813+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-25T09:02:58.251692+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-26T09:05:50.578251+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-27T19:08:16.028789+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-28T20:14:11.136308+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-29T13:51:53.518382+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-30T13:50:45.427169+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-08-31T16:12:30.810377+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-01T13:32:37.372065+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-02T12:49:51.433982+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-03T12:53:13.220293+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-04T12:47:04.184261+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-05T11:51:48.874440+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-06T12:11:02.824285+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-07T14:19:12.236389+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-08T12:55:49.107049+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-09T13:01:45.421042+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-10T12:57:51.652919+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-11T12:52:02.054686+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-12T12:12:58.885115+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-13T13:20:49.746210+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-14T15:04:21.387679+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-15T13:38:57.250802+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-16T13:33:35.972511+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-17T13:33:52.736245+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-18T13:00:29.244009+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-19T12:33:16.865856+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-20T13:05:20.815960+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-21T15:10:32.407379+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-22T13:27:43.384852+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-23T13:42:12.541846+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-24T13:36:08.120338+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-25T13:54:35.048927+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-26T13:11:10.407500+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-27T14:03:15.309886+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-28T16:48:32.839834+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-29T14:53:17.853658+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-09-30T14:58:32.033884+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-01T15:30:00.956312+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-02T14:47:13.772268+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-03T13:28:34.851224+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-04T14:08:07.233053+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-05T17:12:20.358282+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-06T15:16:37.389959+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-07T15:36:29.501285+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-08T15:42:02.425541+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-09T15:21:28.275789+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-10T14:31:04.996265+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-11T14:57:45.188004+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-12T18:00:44.338411+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-13T16:05:31.328017+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-14T13:48:29.241734+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-15T13:30:11.542461+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-16T13:18:50.283014+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-17T12:14:46.556546+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-18T12:39:08.405704+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-19T15:42:09.464738+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-20T13:37:38.077365+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-21T13:53:57.322726+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-22T13:52:34.430273+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-23T13:32:44.162543+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-24T12:44:57.620314+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-25T13:13:45.174061+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-26T15:16:07.388692+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-27T14:37:07.323615+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-28T15:11:06.311552+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-29T15:16:47.715147+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-30T15:05:42.062041+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-10-31T14:35:17.566317+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-01T15:16:56.308400+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-02T18:30:03.348178+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-03T16:18:45.466122+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-04T16:23:28.603600+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-05T16:31:49.481314+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-06T15:59:15.044819+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-07T14:56:24.258219+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-08T15:20:07.471901+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-09T18:54:00.620700+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-10T16:27:44.164998+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-11T16:17:41.461116+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-12T16:52:46.593735+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-13T16:31:21.686555+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-14T15:10:17.915534+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-15T15:42:35.315651+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-16T18:40:29.290580+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-17T17:40:05.492844+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-18T17:23:09.371086+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-19T17:26:10.224501+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-20T17:00:36.743993+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-21T16:12:33.642845+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-22T16:21:58.260357+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-23T20:18:41.357757+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-24T19:33:30.354203+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-25T18:41:04.566605+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-26T18:28:32.974540+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-27T18:15:30.725446+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-28T16:57:06.834108+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-29T16:59:12.598750+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-11-30T21:30:13.418378+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-02T05:52:47.650460+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-03T10:20:16.621901+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-04T17:05:33.992531+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-05T17:16:57.220063+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-06T17:14:46.052853+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-07T21:57:49.597865+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-08T20:33:18.727589+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-09T23:30:24.462248+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-11T01:38:27.206488+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-12T01:36:56.666367+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-13T23:53:34.340861+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-15T05:18:20.382499+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-16T18:59:13.841022+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-17T15:10:28.440412+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-18T15:06:12.734275+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-19T14:17:44.513623+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-20T14:38:05.768407+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-21T17:58:22.727421+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-22T15:56:56.258574+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-23T15:51:11.640530+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-24T15:45:22.911026+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-25T15:48:20.448270+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    },
    {
      "timestamp": "2026-12-26T14:57:52.666426+00:00",
      "value": 32.4,
      "kind": "observed",
      "coverage": 1.0,
      "method_version": "headline-ehi-v2"
    }
  ],
  "ehi_history_meta": {
    "mode": "backcast_plus_observed",
    "method_version": "ehi-backcast-v1",
    "note": "Annual reconstructed points use a fixed four-signal core: young-adult partnering, total fertility, national marriage rate, and teen almost-constant internet use. Current observed snapshots use the full headline EHI basket. Backcast rows publish coverage and components and should not be read as historical observations of metrics that did not yet exist. Current observed snapshots use the current correlation firewall.",
    "sources": [
      {
        "label": "U.S. Census Bureau ACS living-arrangements series",
        "url": "https://api.census.gov/data.html"
      },
      {
        "label": "World Bank total fertility rate",
        "url": "https://api.worldbank.org/"
      },
      {
        "label": "CDC/NCHS national marriage and divorce rates",
        "url": "https://www.cdc.gov/nchs/fastats/marriage-divorce.htm"
      },
      {
        "label": "Pew Research Center teen internet-use survey waves",
        "url": "https://www.pewresearch.org/internet/"
      }
    ]
  }
};
