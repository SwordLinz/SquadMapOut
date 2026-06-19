const A = (name) => `assets/${name}`;

const maps = [
  ["albasrah", "巴士拉"], ["blackcoast", "黑色海岸"], ["chora", "乔拉"], ["fallujah", "费卢杰"], ["goosebay", "鹅湾"],
  ["harju", "哈留"], ["kamdesh", "卡姆德什高地"], ["kohat", "科哈特"], ["kokan", "寇坎"], ["lashkar", "拉什卡河谷"],
  ["logar", "洛加尔山谷"], ["manicouagan", "曼尼古根"], ["mutaha", "穆塔哈"], ["mestia", "梅斯蒂亚"], ["narva", "纳尔瓦"],
  ["skorpo", "斯科普"], ["sanxian", "三贤岛"], ["sumari", "苏玛瑞"], ["tallil", "塔利尔郊区"], ["yehorivka", "叶霍里夫卡"]
];

const modes = [
  ["RAAS_v1", "随机攻守 RAAS_v1"],
  ["Invasion_v1", "侵攻 Invasion_v1"],
  ["Invasion_v2", "侵攻 Invasion_v2"],
  ["AAS_v1", "攻守有序 AAS_v1"],
  ["Seed_v1", "种子 Seed_v1"]
];

const factions = [
  { id: "ADF", label: "ADF澳军", tag: "AU", flag: A("flag_ADF.7e83a7da.png") },
  { id: "BAF", label: "BAF英军", tag: "GB", flag: A("flag_BAF.d037dfff.png") },
  { id: "CAF", label: "CAF加军", tag: "CA", flag: A("flag_CAF.fbf4ac09.png") },
  { id: "INS", label: "INS叛军", tag: "INS", flag: A("flag_INS.9a094f8e.png") },
  { id: "IMF", label: "IMF民兵", tag: "IMF", flag: A("flag_IMF.fe62f838.png") },
  { id: "GFI", label: "GFI伊朗", tag: "IR", flag: A("flag_GFI.7109d014.png") },
  { id: "PLA", label: "PLA解放军", tag: "CN", flag: "" },
  { id: "RGF", label: "RGF俄陆", tag: "RU", flag: A("flag_RGF.b3065ade.png") },
  { id: "USA", label: "USA美陆", tag: "US", flag: A("flag_USA.08fec3aa.png") },
  { id: "USMC", label: "USMC马润", tag: "US", flag: A("flag_USMC.0ccedb3a.png") },
  { id: "VDV", label: "VDV俄空降", tag: "VDV", flag: A("flag_RGF.b3065ade.png") },
  { id: "PLANMC", label: "PLANMC马润", tag: "CN", flag: "" },
  { id: "PLAAGF", label: "PLAAGF两栖", tag: "CN", flag: "" },
  { id: "TLF", label: "TLF土军", tag: "TR", flag: A("flag_TLF.4152c32e.png") },
  { id: "AFU", label: "AFU乌克兰", tag: "UA", flag: A("flag_AFU.7cc783bb.png") },
  { id: "WPMC", label: "WPMC雇佣兵", tag: "WPMC", flag: "" }
];

function unit(name, img = "") {
  return { name, img };
}

function vehicle(name, type, count, refresh, img = "", kind = "ground", commandName = "") {
  return { name, type, count, refresh, img, kind, commandName: commandName || name };
}

const unitsByFaction = {
  ADF: [
    unit("第3旅合成战斗群", A("T_ADF_3rd_Brigade_CombinedArms.37f9ebe6.png")),
    unit("第1皇家澳大利亚团", A("T_ADF_1RAR_Mechanized.fe673dcb.png")),
    unit("第3皇家澳大利亚团", A("T_ADF_3RAR_AirAssault.6542a5c3.png"))
  ],
  BAF: [
    unit("第1约克郡团", A("T_BAF_1_YORKS_Mechanized.c0ae7b49.png")),
    unit("第2伞兵团", A("T_BAF_2_BPR_AirAssault.3e0762c1.png")),
    unit("第3师", A("T_BAF_3DIV_CombinedArms.e4eb3485.png")),
    unit("女王皇家骠骑兵团", A("T_BAF_QRH_Armored.6614ef44.png")),
    unit("皇家后勤军团", A("T_BAF_ROYALLOGI_Support.521d2f7e.png"))
  ],
  CAF: [
    unit("第1加拿大机械化旅", A("T_CAF_1_CMBG_CombinedArms.e6661b2b.png")),
    unit("第12装甲团", A("T_CAF_12e_Regiment_Motorized.828c7e67.png")),
    unit("第3加拿大皇家团", A("T_CAF_3_RCR_AirAssault.632d61f4.png")),
    unit("斯特拉斯科纳骑兵团", A("T_CAF_LdSH_Armored.d290b035.png")),
    unit("范杜斯团", A("T_CAF_VanDoos_Mechanized.91fcf8d7.png")),
    unit("威斯敏斯特团", A("T_CAF_Westminster_LightInfantry.59f72ba4.png"))
  ],
  INS: [
    unit("叛军合成战斗群", A("T_INS_BattleGrp_CombinedArms.82a09667.png")),
    unit("叛军机械化编队", A("T_INS_Mechanized.f0829673.png")),
    unit("叛军摩托化编队", A("T_INS_Motorized.e4b29027.png")),
    unit("叛军装甲编队", A("T_INS_Armored.c2d5042e.png")),
    unit("叛军轻步兵编队", A("T_INS_LightInfantry.9cf20019.png")),
    unit("叛军支援编队", A("T_INS_Support.a530b834.png"))
  ],
  IMF: [
    unit("民兵合成战斗群", A("T_IMF_BattleGroup_CombinedArms.bd9bca48.png")),
    unit("民兵机械化编队", A("T_IMF_Mechanized.e8e79a63.png")),
    unit("民兵摩托化编队", A("T_IMF_Motorized.ba2283d3.png")),
    unit("民兵装甲编队", A("T_IMF_Armored.5ba09355.png")),
    unit("民兵轻步兵编队", A("T_IMF_LightInfantry.b4c2f7cb.png")),
    unit("民兵支援编队", A("T_IMF_Support.0a7c785f.png"))
  ],
  GFI: [
    unit("巴比伦第一军团", A("T_MEA_1st_LegionofBabylon_CombinedArms.29011acc.png")),
    unit("侯赛因维齐尔第二支援旅", A("T_MEA_2nd_Vizir_Hussein_Support.9e753d94.png")),
    unit("卡迭石国王第三机械化旅", A("T_MEA_3rd_King_Qadesh_Mechanized.5ca8cf34.png")),
    unit("亚述亲王第60装甲旅", A("T_MEA_60th_Prince_Assur_Armored.70895722.png")),
    unit("第91空中突击营", A("T_MEA_91st_Battalion_AirAssault.778f93e3.png"))
  ],
  PLA: [
    unit("第118合成旅", A("T_PLA_118th_Brigade_CombinedArms.2f3a87d6.png")),
    unit("第161空中突击旅", A("T_PLA_161st_Brigade_AirAssault.656163df.png")),
    unit("第195重型合成旅", A("T_PLA_195th_Brigade_Armored.b0b7093d.png")),
    unit("第112中型合成旅", A("T_PLA_112th_Brigade_Motorized.508bdd33.png")),
    unit("第149山地步兵旅", A("T_PLA_149th_Brigade_LightInfantry.d4571107.png")),
    unit("第80保障旅", A("T_PLA_80th_Brigade_Support.dfd4f48f.png"))
  ],
  RGF: [
    unit("第49集团军", A("T_RGF_49th_OA_CombinedArms.8930763c.png")),
    unit("第205独立摩步旅", A("T_RGF_205th_OMSBr_Mechanized.68fb8b1f.png")),
    unit("第3摩托化步兵师", A("T_RGF_3rd_Mtr_Div_Motorized.bd29d6bf.png")),
    unit("第6独立坦克旅", A("T_RGF_6th_OTBr_Armored.9a3a9488.png")),
    unit("第1398侦察营", A("T_RGF_1398th_Recon_LightInfantry.26902deb.png"))
  ],
  USA: [
    unit("第1步兵师", A("T_USA_1st_INFDIV_CombinedArms.0d5815fa.png")),
    unit("第1骑兵师", A("T_USA_1st_Cav_Mechanized.aece6402.png")),
    unit("第2骑兵团", A("T_USA_2nd_CAV_Motorized.6c425516.png")),
    unit("第37装甲团", A("T_USA_37th_ArmorRegiment_Armored.c8bb047c.png")),
    unit("第504伞兵团", A("T_USA_504th_PIR_AirAssault.1287ec91.png"))
  ],
  USMC: [
    unit("第31海军陆战队远征队", A("T_USMC_31st_MEU_CombinedArms.6f754d3a.png")),
    unit("第4海军陆战队两栖准备大队", A("T_USMC_4th_MARG_AmphibiousAssault.0b91bd51.png")),
    unit("第1坦克营", A("T_USMC_1st_TNK_BN_Armored.1508cfe9.png")),
    unit("第一海军陆战队团级战斗队", A("T_USMC_1-1stMarines_LightInfantry.17dfed68.png")),
    unit("第3轻装甲侦察营", A("T_USMC_3rd_LAR_BN_Motorized.d685bf2d.png"))
  ],
  VDV: [
    unit("第7近卫空降师", A("T_VDV_7th_Guards_CombinedArms.9d0de937.png")),
    unit("第108近卫机械化团", A("T_VDV_108th_Guards_Mechanized.d1089e42.png")),
    unit("第104坦克营", A("T_VDV_104th_Tank_Battalion_Armored.e74a3f30.png")),
    unit("第217近卫空中突击团", A("T_VDV_217th_Guards_AirAssaut.8b80f092.png")),
    unit("第150支援营", A("T_VDV_150th_Batallion_Support.6cc23e42.png"))
  ],
  PLANMC: [
    unit("第5海军陆战旅", A("T_PLANMC_5th_MarineBrigade_CombinedArms.af662691.png")),
    unit("第7中型营", A("T_PLANMC_7th_Medium_Battalion_Motorized.282d898a.png")),
    unit("第3重型营", A("T_PLANMC_3rd_Heavy_Battalion_Armored.cf470d1f.png")),
    unit("第4特战营", A("T_PLANMC_4th_SpecialCombatBattalion_LightInfantry.3d04c55d.png")),
    unit("第17海军陆战营", A("T_PLANMC_17th_MarineBattalion_Support.b61eb1e6.png"))
  ],
  PLAAGF: [
    unit("第14合成旅", A("T_PLAAGF_14th_Brigade_CombinedArms.183871b3.png")),
    unit("第4中型营", A("T_PLAAGF_4th_Medium_Battalion_Mechanized.a298e7df.png")),
    unit("第9重型营", A("T_PLAAGF_9th_Heavy_Battalion_Armored.a943686e.png"))
  ],
  TLF: [
    unit("第1集团军", A("T_TLF_1st_Army_CombinedArms.c91de58c.png")),
    unit("第1突击旅", A("T_TLF_1st_Cmdo_Brigade_AirAssault.b4973911.png")),
    unit("第4装甲旅", A("T_TLF_4th_ArmoredBrigade_Armored.47a18053.png")),
    unit("第51摩步旅", A("T_TLF_51st_MotorInf_Brigade_Motorized.dd022415.png")),
    unit("第66机械化旅", A("T_TLF_66th_MechInfBrigade_Mechanized.b8fbeb1c.png"))
  ],
  AFU: [
    unit("第35海军陆战旅", A("T_AFU_35th_Marine_CombinedArms.8ab8ae32.png")),
    unit("第35两栖突击旅", A("T_AFU_35thMB_AmphibiousAssault.3c7622fc.png")),
    unit("第28机械化旅", A("T_AFU_28thMB_Mechanized.faf4eddf.png")),
    unit("第58摩托化步兵旅", A("T_AFU_58thIMIB_Motorized.c9c5762e.png")),
    unit("第95空中突击旅", A("T_AFU_95thAAB_AirAssault.1ef103db.png")),
    unit("第1坦克旅", A("T_AFU_1stTB_Armored.0a6a771e.png"))
  ],
  WPMC: [
    unit("蝎尾狮安保特遣队", A("T_WPMC_ManticoreSecurityTaskForce_CombinedArms.011fd812.png")),
    unit("黑水空中联队", A("T_WPMC_MurkWaterAirWing_AirAssault.c555f94b.png")),
    unit("守望6巡逻队", A("T_WPMC_Overwatch6PatrolGroup_LightInfantry.0fc2b792.png"))
  ],
  default: [unit("通用机械化编队"), unit("通用摩托化编队"), unit("通用装甲编队"), unit("通用轻步兵编队"), unit("通用直升机分队")]
};

const vehiclesByFaction = {
  ADF: [
    vehicle("PMV RWS", "轻型车", 2, 0, A("BP_PMV_RWS.81831215.png")),
    vehicle("ASLAV", "轮式装甲车", 2, 0, A("BP_ASLAV.e13feb78.png")),
    vehicle("M1A1", "主战坦克", 1, 20, A("BP_AUS_M1A1.e7a95204.png"), "ground", "M1A1主战坦克"),
    vehicle("UH-1H", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  BAF: [
    vehicle("LPPV", "轻型车", 2, 0, A("BP_LPPV_M2RWS.4a42a2c4.png")),
    vehicle("FV432", "履带装甲车", 2, 0, A("BP_FV432_RWS.dd8771fd.png")),
    vehicle("FV510", "步兵战车", 1, 10, A("BP_FV510.c3529892.png"), "ground", "武士步战车"),
    vehicle("FV520 CTAS", "轮式侦察车", 1, 10, A("BP_FV520UA_CTAS40.c9ab5b89.png")),
    vehicle("FV4034", "主战坦克", 1, 20, A("BP_FV4034.c5e430fb.png"), "ground", "挑战者2主战坦克"),
    vehicle("SA330", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  CAF: [
    vehicle("TAPV C16", "轻型车", 2, 0, A("BP_TAPV_C16_Desert.4c9b35ab.png")),
    vehicle("LAV 6", "轮式装甲车", 2, 0, A("BP_LAV6_Desert.8021aaa5.png")),
    vehicle("Coyote", "侦察车", 1, 0, A("BP_LAV2_Coyote.dcdfa234.png")),
    vehicle("M1A1", "主战坦克", 1, 20, A("BP_AUS_M1A1.e7a95204.png"), "ground", "M1A1主战坦克"),
    vehicle("CH-146", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  INS: [
    vehicle("Technical SPG-9", "武装皮卡", 2, 0, A("BP_Technical_SPG9_INS_Armoured.acf6840c.png"), "ground", "SPG-9武装皮卡"),
    vehicle("Technical 2 Seat SPG-9", "武装皮卡", 2, 0, A("BP_Technical2Seater_Camo_SPG9.700ef706.png"), "ground", "SPG-9武装皮卡"),
    vehicle("BRDM-2", "侦察车", 1, 0, A("BP_BRDM-2_Insurgents.14de2f82.png")),
    vehicle("BMP-1", "步兵战车", 1, 10, A("BP_BMP1_INS.1dfed14a.png")),
    vehicle("T-62", "主战坦克", 1, 20, A("BP_T62.9337fc44.png"), "ground", "T-62主战坦克")
  ],
  IMF: [
    vehicle("BRDM-2", "侦察车", 1, 0, A("BP_BRDM-2_MIL.f395550d.png")),
    vehicle("BTR-80", "装甲输送车", 1, 0, A("BP_BTR80_Militia.d6b9360a.png")),
    vehicle("BMP-1", "步兵战车", 1, 10, A("BP_BMP1_MIL.51a400b0.png")),
    vehicle("BMP-2", "步兵战车", 1, 10, A("BP_BMP2_IMF.1e67a258.png")),
    vehicle("T-62", "主战坦克", 1, 20, A("BP_T62_MIL.68c132f7.png"), "ground", "T-62主战坦克"),
    vehicle("T-72A", "主战坦克", 1, 20, A("BP_T72A_IMF.edc44f97.png"), "ground", "T-72A主战坦克")
  ],
  GFI: [
    vehicle("BRDM-2", "侦察车", 1, 0, A("BP_BRDM-2_MEA.4db09de5.png")),
    vehicle("BMP-1", "步兵战车", 1, 10, A("BP_BMP1_MEA.5cfdb564.png")),
    vehicle("BMP-2", "步兵战车", 1, 10, A("BP_BMP2_MEA.655f7d90.png")),
    vehicle("T-62", "主战坦克", 1, 20, A("BP_T62_MEA.7f2e3e45.png"), "ground", "T-62主战坦克"),
    vehicle("T-72AV", "主战坦克", 1, 20, A("BP_T72AV_MEA.bb8a08cd.png"), "ground", "T-72AV主战坦克")
  ],
  PLA: [
    vehicle("CSK131 QJZ89", "轻型火力车", 1, 0, A("BP_CSK131_RWS_Desert.787ae3f8.png")),
    vehicle("CSK131 QLZ87", "轻型火力车", 1, 0, A("BP_CSK131_HJ8ATGM_Desert.cc8c8c02.png")),
    vehicle("ZSL92A QJZ89", "轮式装甲车", 1, 0, A("BP_ZSL10_QJZ-89_Desert.c4d1ba41.png"), "ground", "92A式装甲车"),
    vehicle("ZBL08", "步兵战车", 1, 0, A("BP_ZBL08_HJ73C_Desert.243dc1a4.png"), "ground", "08式步兵战车"),
    vehicle("ZBD04A", "步兵战车", 1, 0, A("BP_ZBD04A.f03b1e09.png"), "ground", "04A式步兵战车"),
    vehicle("ZTZ-99A", "主战坦克", 1, 15, A("BP_ZTZ99_Desert_wCage.eb51ff90.png"), "ground", "99A式主战坦克"),
    vehicle("Z-9A", "直升机", 1, 0, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  RGF: [
    vehicle("Tigr RWS", "轻型车", 2, 0, A("BP_Tigr_RWS_Desert.c98927fc.png")),
    vehicle("BRDM-2", "侦察车", 1, 0, A("BP_BRDM-2_RUS_Desert.722f3855.png")),
    vehicle("BTR-80", "装甲输送车", 1, 0, A("BP_BTR80_RUS_Desert.ea19735c.png")),
    vehicle("BTR-82A", "装甲输送车", 1, 0, A("BP_BTR82A_RUS_Desert.f72e6850.png")),
    vehicle("BMP-2M", "步兵战车", 1, 10, A("BP_BMP2M_Desert.3649d974.png")),
    vehicle("BMP-3M", "步兵战车", 1, 10, A("BP_BMP3M_Desert.a210ca09.png")),
    vehicle("T-72B3", "主战坦克", 1, 20, A("BP_T72B3_Desert.0ba60d3f.png"), "ground", "T-72B3主战坦克"),
    vehicle("T-90A", "主战坦克", 1, 20, A("BP_T90A_Desert.dd02dfb8.png"), "ground", "T-90A主战坦克")
  ],
  USA: [
    vehicle("M1151 CROWS", "轻型车", 2, 0, A("BP_M1151_CROWS.2c732f45.png")),
    vehicle("M1151 MK19", "轻型车", 2, 0, A("BP_M1151_Mk19.c98e9487.png")),
    vehicle("M1151 TOW", "反坦克车", 1, 0, A("BP_M1151_Light_TOW.2d3ed129.png")),
    vehicle("M1126", "装甲输送车", 2, 0, A("BP_M1126_M240.5be5a5e0.png")),
    vehicle("M1128", "机动炮车", 1, 15, A("BP_M1128.21aecf42.png")),
    vehicle("M1A2", "主战坦克", 1, 20, A("BP_M1A2.f98d67f1.png"), "ground", "M1A2主战坦克"),
    vehicle("UH-60M", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  USMC: [
    vehicle("M1151 M2", "轻型车", 2, 0, A("BP_M1151_CROWS.2c732f45.png")),
    vehicle("AAVP-7A1", "两栖装甲车", 2, 0, A("BP_ZBD05_HJ73C.b94f7a81.png")),
    vehicle("LAV-25", "轮式装甲车", 2, 0, A("BP_LAV25.c568424c.png")),
    vehicle("M1A1", "主战坦克", 1, 20, A("BP_M1A1_USMC.e1c3eb98.png"), "ground", "M1A1主战坦克"),
    vehicle("UH-1Y", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  VDV: [
    vehicle("BMD-1M", "空降战车", 1, 0, A("BP_BMD1M_Desert.4ce664b2.png")),
    vehicle("BMD-4M", "空降战车", 1, 10, A("BP_BMD4M_Desert.2483d96d.png")),
    vehicle("Sprut-SDM1", "坦克歼击车", 1, 15, A("BP_Sprut_Desert.55142d8a.png")),
    vehicle("T-72B3", "主战坦克", 1, 20, A("BP_T72B3_Desert.0ba60d3f.png"), "ground", "T-72B3主战坦克")
  ],
  PLANMC: [
    vehicle("CSK131 RWS", "轻型车", 1, 0, A("BP_CSK131_RWS_Naval.0da10dec.png")),
    vehicle("ZBL08 Naval", "步兵战车", 1, 0, A("BP_ZBL08_HJ73C_Naval.2b84cefe.png"), "ground", "08式步兵战车"),
    vehicle("ZSL10 Naval", "轮式装甲车", 1, 0, A("BP_ZSL10_QJZ-89_Naval.71045961.png"), "ground", "10式轮式装甲车"),
    vehicle("ZTD05", "两栖突击车", 1, 15, A("BP_ZTD05.3c0ec9ae.png"), "ground", "05式两栖突击车"),
    vehicle("ZBD05", "两栖步战车", 1, 10, A("BP_ZBD05_HJ73C.b94f7a81.png"), "ground", "05式两栖步兵战车")
  ],
  PLAAGF: [
    vehicle("ZBL08 Woodland", "步兵战车", 1, 0, A("BP_ZBL08_HJ73C_Naval.2b84cefe.png"), "ground", "08式步兵战车"),
    vehicle("ZBD05 Woodland", "两栖步战车", 1, 10, A("BP_ZBD05_HJ73C_Woodland.d0195db1.png"), "ground", "05式两栖步兵战车"),
    vehicle("ZTD05 Woodland", "两栖突击车", 1, 15, A("BP_ZTD05_WoodLand.47d15ac2.png"), "ground", "05式两栖突击车"),
    vehicle("ZTZ-99A", "主战坦克", 1, 15, A("BP_ZTZ99_wCage.d28602b7.png"), "ground", "99A式主战坦克")
  ],
  TLF: [
    vehicle("Cobra II RWS", "轻型车", 2, 0, A("BP_Cobra2_RWS_M2_Desert.dc774647.png")),
    vehicle("ACV-15", "装甲输送车", 2, 0, A("BP_ACV-15_Desert.682d9829.png")),
    vehicle("PARS III", "轮式装甲车", 1, 0, A("BP_PARS3_Desert.316725f9.png")),
    vehicle("M60T", "主战坦克", 1, 20, A("BP_M60T_Desert.498b499e.png"), "ground", "M60T主战坦克"),
    vehicle("UH-1H", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  AFU: [
    vehicle("BMP-1TS", "步兵战车", 1, 10, A("BP_BMP1TS_AFU.f1330338.png")),
    vehicle("BTR-4", "轮式装甲车", 1, 0, A("BP_BTR4_AFU.8c68e6f4.png")),
    vehicle("T-64BM2", "主战坦克", 1, 20, A("BP_T64BM2_AFU.78a5430a.png"), "ground", "T-64BM2主战坦克"),
    vehicle("UH-1H", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  WPMC: [
    vehicle("Loach CAS", "侦察直升机", 1, 6, A("BP_Loach_CAS_Small.7421710e.png"), "heli"),
    vehicle("FNFAL", "轻型车", 1, 0, A("BP_FNFAL.f990734a.png")),
    vehicle("M1151 CROWS", "轻型车", 2, 0, A("BP_M1151_CROWS.2c732f45.png")),
    vehicle("UH-1H", "直升机", 2, 6, A("BP_UH1H.6a8cb791.png"), "heli")
  ],
  default: [
    vehicle("运输卡车", "通用载具", 2, 0),
    vehicle("后勤卡车", "通用载具", 2, 0),
    vehicle("轻型武装车", "通用载具", 2, 0),
    vehicle("装甲输送车", "通用载具", 2, 0),
    vehicle("直升机", "通用载具", 2, 6, "", "heli")
  ]
};

const state = {
  map: maps[0],
  mode: modes[3],
  faction: factions.find((item) => item.id === "USMC"),
  unit: null,
  vehicle: null
};

function byId(id) {
  return document.getElementById(id);
}

function createButton(className, text, active, onClick, extra = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `${className}${active ? " active" : ""}`;
  button.innerHTML = `${extra}<span>${text}</span>`;
  button.addEventListener("click", onClick);
  return button;
}

function renderMaps() {
  const grid = byId("mapGrid");
  grid.innerHTML = "";
  maps.forEach((item) => {
    grid.appendChild(createButton("tile", item[1], state.map[0] === item[0], () => {
      state.map = item;
      renderAll();
    }));
  });
}

function renderModes() {
  const grid = byId("modeGrid");
  grid.innerHTML = "";
  modes.forEach((item) => {
    grid.appendChild(createButton("list-item", item[1], state.mode[0] === item[0], () => {
      state.mode = item;
      renderAll();
    }));
  });
}

function renderFactions() {
  const grid = byId("factionGrid");
  grid.innerHTML = "";
  factions.forEach((item) => {
    const flag = item.flag
      ? `<img class="faction-flag" src="${item.flag}" alt="">`
      : `<span class="faction-flag text">${item.tag}</span>`;
    grid.appendChild(createButton("tile faction-tile", item.label, state.faction.id === item.id, () => {
      state.faction = item;
      state.unit = null;
      state.vehicle = null;
      renderAll();
    }, flag));
  });
}

function getUnits() {
  return unitsByFaction[state.faction.id] || unitsByFaction.default;
}

function renderUnits() {
  const units = getUnits();
  if (!state.unit || !units.some((item) => item.name === state.unit.name)) {
    state.unit = units[0];
  }
  const grid = byId("unitGrid");
  grid.innerHTML = "";
  units.forEach((item) => {
    const icon = item.img ? `<img class="unit-icon" src="${item.img}" alt="">` : "";
    grid.appendChild(createButton("list-item unit-row", item.name, state.unit.name === item.name, () => {
      state.unit = item;
      renderAll();
    }, icon));
  });
}

function getVehicles() {
  return vehiclesByFaction[state.faction.id] || vehiclesByFaction.default;
}

function renderVehicles() {
  const vehicles = getVehicles();
  if (!state.vehicle || !vehicles.some((item) => item.name === state.vehicle.name)) {
    state.vehicle = vehicles[0];
  }
  const grid = byId("vehicleGrid");
  grid.innerHTML = "";
  vehicles.forEach((item) => {
    const button = createButton("vehicle-row", "", state.vehicle.name === item.name, () => {
      state.vehicle = item;
      renderAll();
    });
    const icon = item.img
      ? `<img src="${item.img}" alt="">`
      : `<span>${item.kind === "heli" ? "⌁" : "▣"}</span>`;
    button.innerHTML = `
      <span class="vehicle-icon">${icon}</span>
      <span><strong>${item.name}</strong><br><small>${item.type}</small></span>
      <span>${item.count}</span>
      <span>${item.refresh}</span>
    `;
    grid.appendChild(button);
  });
}

function squadName(selectedVehicle) {
  const name = selectedVehicle.commandName;
  if (!byId("commonName").checked) {
    return `${state.faction.id} ${name}`;
  }
  if (selectedVehicle.kind === "heli") {
    return name.includes("直升机") ? name : `${name} 直升机`;
  }
  return name;
}

function buildCommand() {
  const lock = byId("lockSquad").checked ? " 1" : " 0";
  const base = `CreateSquad "${squadName(state.vehicle)}"${lock}`;
  if (!byId("cycleMode").checked) {
    return base;
  }
  const delay = Number(byId("commandDelay").value);
  if (delay <= 0) {
    return base;
  }
  return `${base}\n# wait ${delay}s\n${base}`;
}

function updateLabels() {
  byId("selectedMapLabel").textContent = state.map[1];
  byId("selectedModeLabel").textContent = state.mode[0];
  byId("selectedFactionLabel").textContent = state.faction.id;
  byId("selectedUnitLabel").textContent = state.unit ? state.unit.name : "";
  byId("selectedVehicleLabel").textContent = state.vehicle ? state.vehicle.name : "";
  byId("delayLabel").textContent = byId("commandDelay").value;
  byId("commandOutput").value = buildCommand();
}

function log(message) {
  const output = byId("logOutput");
  const time = new Date().toLocaleTimeString();
  output.value = `[${time}] ${message}\n${output.value}`;
}

function renderAll() {
  renderMaps();
  renderModes();
  renderFactions();
  renderUnits();
  renderVehicles();
  updateLabels();
}

["lockSquad", "commonName", "cycleMode", "commandDelay"].forEach((id) => {
  byId(id).addEventListener("input", updateLabels);
});

byId("copyCommand").addEventListener("click", async () => {
  byId("commandOutput").select();
  try {
    await navigator.clipboard.writeText(byId("commandOutput").value);
    log("命令已复制到剪贴板。");
  } catch {
    document.execCommand("copy");
    log("已尝试使用兼容方式复制命令。");
  }
});

byId("resetForm").addEventListener("click", () => {
  state.map = maps[0];
  state.mode = modes[3];
  state.faction = factions.find((item) => item.id === "USMC");
  state.unit = null;
  state.vehicle = null;
  byId("lockSquad").checked = false;
  byId("commonName").checked = true;
  byId("cycleMode").checked = true;
  byId("commandDelay").value = 0;
  renderAll();
  log("已重置选择。");
});

byId("addVehicle").addEventListener("click", () => {
  const name = prompt("输入自定义载具名称：");
  if (!name) return;
  const list = vehiclesByFaction[state.faction.id] || (vehiclesByFaction[state.faction.id] = [...vehiclesByFaction.default]);
  const item = vehicle(name.trim(), "自定义载具", 1, 0);
  list.push(item);
  state.vehicle = item;
  renderAll();
  log(`已新增载具：${item.name}`);
});

renderAll();
log("本地抢载具工具已就绪。");
