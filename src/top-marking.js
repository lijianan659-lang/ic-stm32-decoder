export const VERIFIED_TOP_MARKINGS = [
  {
    "mark": "ZAKX",
    "mpn": "TPL5010DDCR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DDC)",
    "kind": "Cryptic SMD",
    "src": "TI SNAS650 packaging addendum",
    "trap": "Marking ZAKX bears zero resemblance to TPL5010; verify pin-1 dot and SOT-23-Thin 6-pin body.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tpl5010ddcr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tpl5010.pdf"
  },
  {
    "mark": "PTSI",
    "mpn": "TPS62130RGTR / TPS62130RGTT",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-16 (RGT, 3x3 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSAG7 packaging addendum",
    "trap": "Adjustable output; PG pulls low when EN=Low. Do not mix with PA6I (TPS62130A, PG high-Z when EN=Low). MSL 2.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps62130rgtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps62130.pdf"
  },
  {
    "mark": "PA6I",
    "mpn": "TPS62130ARGTR / TPS62130ARGTT",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-16 (RGT, 3x3 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSAG7 packaging addendum",
    "trap": "A-variant of TPS62130 (PG stays high-impedance when EN=Low); plain TPS62130RGTR is marked PTSI.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps62130rgtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps62130.pdf"
  },
  {
    "mark": "QVX",
    "mpn": "TPS62131RGTR / TPS62131RGTT",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-16 (RGT, 3x3 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSAG7 packaging addendum",
    "trap": "Fixed 1.8 V output variant of TPS62130 family (QVY = 2.5 V TPS62132, QVZ = 3.3 V TPS62133, PTSI = adjustable).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps62130rgtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps62130.pdf"
  },
  {
    "mark": "QVY",
    "mpn": "TPS62132RGTR / TPS62132RGTT",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-16 (RGT, 3x3 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSAG7 packaging addendum",
    "trap": "Fixed 2.5 V output variant of TPS62130 family; do not place on adjustable PTSI feedback-divider boards.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps62130rgtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps62130.pdf"
  },
  {
    "mark": "QVZ",
    "mpn": "TPS62133RGTR / TPS62133RGTT",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-16 (RGT, 3x3 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSAG7 packaging addendum",
    "trap": "Fixed 3.3 V output variant of TPS62130 family; adjustable TPS62130RGTR is marked PTSI.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps62130rgtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps62130.pdf"
  },
  {
    "mark": "AVW",
    "mpn": "TPS3808G01DBVR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SBVS050 packaging table",
    "trap": "Adjustable 0.405 V threshold voltage supervisor; fixed-threshold G33/G50 trims carry different 3-letter SOT-23-6 codes.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3808g01dbvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3808.pdf"
  },
  {
    "mark": "12MV",
    "mpn": "OPA197IDBVR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-5 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SBOS737 orderable addendum",
    "trap": "36 V rail-to-rail CMOS op amp in 5-pin SOT-23; verify 5-pin DBV pin order against SOIC-8.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa197idbvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa197.pdf"
  },
  {
    "mark": "AJNN",
    "mpn": "MCP4725A0T-E/CH",
    "mfr": "Microchip Technology",
    "pkg": "SOT-23-6 (CH)",
    "kind": "Wildcard SMD",
    "pat": "^AJ[A-Z0-9]{2}$",
    "src": "Microchip DS22039D Section 8.1",
    "trap": "First two letters set factory I2C address bits: AJ = A0 (00), AP = A1 (01), AQ = A2 (10), AR = A3 (11); last two characters (NN) are Microchip's alphanumeric traceability code.",
    "pageUrl": "https://www.partvane.com/parts/microchip-technology/mcp4725a0t-e-ch/",
    "datasheetUrl": "https://ww1.microchip.com/downloads/en/DeviceDoc/22039d.pdf"
  },
  {
    "mark": "APNN",
    "mpn": "MCP4725A1T-E/CH",
    "mfr": "Microchip Technology",
    "pkg": "SOT-23-6 (CH)",
    "kind": "Wildcard SMD",
    "pat": "^AP[A-Z0-9]{2}$",
    "src": "Microchip DS22039D Section 8.1",
    "trap": "I2C address option A1 (AP + 2-char trace code). Will NACK firmware written for A0 (AJNN) if A0 pin is tied the same way.",
    "pageUrl": "https://www.partvane.com/parts/microchip-technology/mcp4725a0t-e-ch/",
    "datasheetUrl": "https://ww1.microchip.com/downloads/en/DeviceDoc/22039d.pdf"
  },
  {
    "mark": "AQNN",
    "mpn": "MCP4725A2T-E/CH",
    "mfr": "Microchip Technology",
    "pkg": "SOT-23-6 (CH)",
    "kind": "Wildcard SMD",
    "pat": "^AQ[A-Z0-9]{2}$",
    "src": "Microchip DS22039D Section 8.1",
    "trap": "I2C address option A2 (AQ + 2-char trace code); not firmware drop-in for A0 (AJNN) without changing I2C target address.",
    "pageUrl": "https://www.partvane.com/parts/microchip-technology/mcp4725a0t-e-ch/",
    "datasheetUrl": "https://ww1.microchip.com/downloads/en/DeviceDoc/22039d.pdf"
  },
  {
    "mark": "ARNN",
    "mpn": "MCP4725A3T-E/CH",
    "mfr": "Microchip Technology",
    "pkg": "SOT-23-6 (CH)",
    "kind": "Wildcard SMD",
    "pat": "^AR[A-Z0-9]{2}$",
    "src": "Microchip DS22039D Section 8.1",
    "trap": "I2C address option A3 (AR + 2-char trace code) in SOT-23-6.",
    "pageUrl": "https://www.partvane.com/parts/microchip-technology/mcp4725a0t-e-ch/",
    "datasheetUrl": "https://ww1.microchip.com/downloads/en/DeviceDoc/22039d.pdf"
  },
  {
    "mark": "1M3Q",
    "mpn": "LMR43610MSC3RPERQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-9 (RPE, 2x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSBE0H addendum (Oct 2025)",
    "trap": "36 V, 1 A AEC-Q100 fixed 3.3 V buck, spread spectrum, Pin 1 = MODE/SYNC. 2M3Q is the 2 A LMR43620MSC3RPERQ1; 1R3Q changes Pin 1 to RT!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmr43610msc3rperq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmr43610-q1.pdf"
  },
  {
    "mark": "2M3Q",
    "mpn": "LMR43620MSC3RPERQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-9 (RPE, 2x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSBE0H addendum (Oct 2025)",
    "trap": "36 V, 2 A AEC-Q100 fixed 3.3 V buck, spread spectrum, Pin 1 = MODE/SYNC (2C3Q omits spread spectrum; 2R3Q changes Pin 1 to RT). MSL 2.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmr43610msc3rperq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmr43610-q1.pdf"
  },
  {
    "mark": "1R3Q",
    "mpn": "LMR43610RS3QRPERQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-9 (RPE, 2x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSBE0H Table 4-1",
    "trap": "Hardware pin trap: on 1R3Q/2R3Q, Pin 1 is RT (resistor-set frequency), whereas on 1M3Q/2M3Q Pin 1 is MODE/SYNC logic input.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmr43610msc3rperq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmr43610-q1.pdf"
  },
  {
    "mark": "Q6146Q / AAS",
    "mpn": "LMQ61460AASQRJRRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-14 (RJR, 4x3.5 mm)",
    "kind": "Two-line SMD",
    "src": "TI SNVSBP4D addendum (Oct 2025)",
    "trap": "Second line AAS = Auto PFM/PWM mode (7 uA typ sleep IQ on 12 V battery). Do NOT accept Q6146Q / AFS (Forced PWM, drains battery in sleep)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmq61460aasqrjrrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmq61460-q1.pdf"
  },
  {
    "mark": "Q6146Q / AFS",
    "mpn": "LMQ61460AFSQRJRRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-14 (RJR, 4x3.5 mm)",
    "kind": "Two-line SMD",
    "src": "TI SNVSBP4D Table 4-1",
    "trap": "Second line AFS = continuous Forced PWM at light load; shares first line Q6146Q with AAS Auto-PFM variant.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmq61460aasqrjrrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmq61460-q1.pdf"
  },
  {
    "mark": "240A1E",
    "mpn": "INA240A1EDRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SBOS776 addendum (Nov 2025)",
    "trap": "A1 = 20 V/V gain, E = AEC-Q100 Grade 0 (-40 to +150 °C), MSL 2. 240A1Q is Grade 1 (-40 to +125 °C); 240A2E / 240A2Q are 50 V/V gain!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ina240a1edrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ina240-q1.pdf"
  },
  {
    "mark": "240A2E",
    "mpn": "INA240A2EDRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SBOS776 addendum (Nov 2025)",
    "trap": "A2 = 50 V/V gain, E = AEC-Q100 Grade 0 (-40 to +150 °C). Not gain-compatible with 240A1E (20 V/V).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ina240a1edrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ina240-q1.pdf"
  },
  {
    "mark": "240A1Q",
    "mpn": "INA240A1QDRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SBOS776 addendum (Nov 2025)",
    "trap": "A1 = 20 V/V gain, Q = AEC-Q100 Grade 1 (-40 to +125 °C); cannot substitute for E-grade (240A1E) above 125 °C.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ina240a1edrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ina240-q1.pdf"
  },
  {
    "mark": "240A2Q",
    "mpn": "INA240A2QDRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SBOS776 addendum (Nov 2025)",
    "trap": "A2 = 50 V/V gain, Q = AEC-Q100 Grade 1 (-40 to +125 °C).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ina240a1edrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ina240-q1.pdf"
  },
  {
    "mark": "1057AV",
    "mpn": "TCAN1057AVDRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLLSEW9 addendum (Apr 2026)",
    "trap": "V suffix puts 1.7-5.5 V VIO level-shifter supply on Pin 5 (leaving Pin 5 floating locks out TXD/RXD). Non-V 1057A has Pin 5 = NC!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tcan1057avdrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tcan1057a-q1.pdf"
  },
  {
    "mark": "2HFF",
    "mpn": "TCAN1057AVDDFRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-8 (DDF)",
    "kind": "Cryptic SMD",
    "src": "TI SLLSEW9 addendum (Apr 2026)",
    "trap": "SOT-23-8 package variant of TCAN1057AV-Q1 (SOIC-8 is marked 1057AV).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tcan1057avdrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tcan1057a-q1.pdf"
  },
  {
    "mark": "1042V",
    "mpn": "TCAN1042HGVDR / TCAN1042HVDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLLSES7 packaging table",
    "trap": "1042V confirms Pin 8 = VIO level shifter, whereas plain 1042 is shared by 2 Mbps TCAN1042HDR and 5 Mbps TCAN1042HGDR—check reel label!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tcan1042hgvdr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tcan1042hgv.pdf"
  },
  {
    "mark": "VP230",
    "mpn": "SN65HVD230DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLOS346O family table",
    "trap": "3.3 V CAN transceiver with listen-only standby (370 uA). VP231 = SN65HVD231 (40 nA sleep, receiver off); VP232 = SN65HVD232 (no RS/Vref).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd230dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd230.pdf"
  },
  {
    "mark": "VP231",
    "mpn": "SN65HVD231DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLOS346O family table",
    "trap": "Sleep-mode 3.3 V CAN transceiver (receiver turns off in sleep, cannot bus-wake like VP230 / SN65HVD230).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd231dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd230.pdf"
  },
  {
    "mark": "M747",
    "mpn": "LM74700QDBVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Truncated MPN",
    "src": "TI SBVS367 packaging table",
    "trap": "6-pin SOT-23 automotive ideal diode controller; the 8-pin SOT-23-8 DDF variant is marked 747F.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm74700qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm74700-q1.pdf"
  },
  {
    "mark": "7721",
    "mpn": "ISO7721DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, narrow)",
    "kind": "Truncated MPN",
    "src": "TI SLLSEU1 packaging table",
    "trap": "Default-HIGH fail-safe digital isolator in narrow SOIC-8; 7721F is default-LOW fail-safe, and DW-16 wide body marks ISO7721.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso7721dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso7721.pdf"
  },
  {
    "mark": "AMC3330Q",
    "mpn": "AMC3330QDWERQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 wide (DWE)",
    "kind": "Truncated MPN",
    "src": "TI SBAS998 addendum (Feb 2026)",
    "trap": "Automotive isolated amplifier with integrated DC/DC; MSL Level 3 (168-hour floor life—check humidity indicator card!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/amc3330qdwerq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/amc3330-q1.pdf"
  },
  {
    "mark": "AMC1301",
    "mpn": "AMC1301DWVR / AMC1301DWVRG4",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 wide (DWV)",
    "kind": "Truncated MPN",
    "src": "TI SBAS695 packaging table",
    "trap": "Both -40..125 °C and -55..125 °C order codes carry AMC1301 top mark; MSL Level 3 (168 hours).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/amc1301dwvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/amc1301.pdf"
  },
  {
    "mark": "BQ27 441A",
    "mpn": "BQ27441DRZR-G1A",
    "mfr": "Texas Instruments",
    "pkg": "SON-12 (DRZ, 2.5x4 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLUSBH1 packaging table",
    "trap": "G1A is for 4.2 V max LiCoO2 chemistry; G1B (4.30/4.35 V chemistry) is a distinct fuel-gauge profile.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/bq27441drzr-g1a/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/bq27441-g1.pdf"
  },
  {
    "mark": "70",
    "mpn": "TUSB320IRWBR",
    "mfr": "Texas Instruments",
    "pkg": "X2QFN-12 (RWB, 1.6x1.6 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLLSEN9F packaging table",
    "trap": "Industrial -40 to +85 °C USB Type-C CC controller; commercial 0 to +70 °C TUSB320RWBR in the identical 1.6x1.6 mm X2QFN is marked 20!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tusb320irwbr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tusb320.pdf"
  },
  {
    "mark": "20",
    "mpn": "TUSB320RWBR",
    "mfr": "Texas Instruments",
    "pkg": "X2QFN-12 (RWB, 1.6x1.6 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLLSEN9F packaging table",
    "trap": "Commercial 0 to +70 °C grade of TUSB320; fails industrial cold-chamber qualification where marking 70 (TUSB320I) is required.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tusb320irwbr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tusb320.pdf"
  },
  {
    "mark": "3070",
    "mpn": "TPS63070RNMR / TPS63070RNMT",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-15 (RNM)",
    "kind": "Truncated MPN",
    "src": "TI SLVSC58B packaging addendum",
    "trap": "Adjustable 2-16 V buck-boost converter; fixed-output siblings mark 0701 (TPS630701) and 0702 (TPS630702).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps63070rnmr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps63070.pdf"
  },
  {
    "mark": "05L",
    "mpn": "DRV2605LDGSR / DRV2605LDGST",
    "mfr": "Texas Instruments",
    "pkg": "VSSOP-10 (DGS)",
    "kind": "Cryptic SMD",
    "src": "TI SLOS854D packaging addendum",
    "trap": "VSSOP-10 LRA/ERM haptic driver marks 05L (9-ball DSBGA marks 2605L); check non-L DRV2605 supply range if replacing.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/drv2605ldgsr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/drv2605l.pdf"
  },
  {
    "mark": "LMK61E2",
    "mpn": "LMK61E2-SIAR",
    "mfr": "Texas Instruments",
    "pkg": "QFM-8 (SIA, 7x5 mm)",
    "kind": "Two-line SMD",
    "src": "TI SNAS674C (May 2025)",
    "trap": "Plain LMK61E2 boots at 156.25 MHz LVPECL; LMK61E2 BAA boots at 156.25 MHz LVDS and LMK61E2 BBA at 125 MHz LVDS. MSL 3.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmk61e2-siar/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmk61e2.pdf"
  },
  {
    "mark": "UCC21520",
    "mpn": "UCC21520DWR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 wide (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLUSCJ9 packaging table",
    "trap": "8 V UVLO version (9.2-25 V VDDA/B); UCC21520A is the 5 V UVLO version—do not swap on 5 V gate-drive rails! MSL 2.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc21520dwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc21520.pdf"
  },
  {
    "mark": "PCM5102A",
    "mpn": "PCM5102APWR",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-20 (PW)",
    "kind": "Truncated MPN",
    "src": "TI SLAS764 packaging table",
    "trap": "Commercial -25 to +85 °C audio DAC; -40 to +125 °C requires automotive PCM5102AQPWRQ1.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/pcm5102apwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/pcm5102a.pdf"
  },
  {
    "mark": "12",
    "mpn": "TPS51200DRCR",
    "mfr": "Texas Instruments",
    "pkg": "VSON-10 (DRC, 3x3 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLUS812 orderable addendum",
    "trap": "DDR VTT sink/source termination regulator in 3x3 mm VSON-10; 2-digit code '12' requires matching 10-pin exposed-pad DRC outline.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps51200drcr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps51200.pdf"
  },
  {
    "mark": "4302",
    "mpn": "TPS54302DDCR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-THIN-6 (DDC)",
    "kind": "Truncated MPN",
    "src": "TI SLVSD66 orderable addendum",
    "trap": "28 V, 3 A synchronous buck in SOT-23-6; TPS54202DDCR (2 A) sits in the identical 6-pin DDC footprint.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps54302ddcr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps54302.pdf"
  },
  {
    "mark": "O2140A",
    "mpn": "OPA2140AIDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SBOS498 orderable addendum",
    "trap": "Precision JFET dual op amp; leading 'O' replaces 'OPA' on narrow SOIC-8.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa2140aidr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa2140.pdf"
  },
  {
    "mark": "O2333A",
    "mpn": "OPA2333AIDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SBOS351 orderable addendum",
    "trap": "Zero-drift CMOS dual op amp in SOIC-8.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa2333aidr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa2333.pdf"
  },
  {
    "mark": "L2904B",
    "mpn": "LM2904BIDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLOS068AB addendum",
    "trap": "36 V, -40 to +125 °C B-die dual op amp; legacy 26 V LM2904DR marks LM2904, and -40 to +85 °C LM358BIDR marks LM358B.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm2904bidr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm358b.pdf"
  },
  {
    "mark": "LM393B",
    "mpn": "LM393BIDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLCS005AH addendum",
    "trap": "36 V, -40 to +85 °C B-generation dual comparator; commercial 0 to +70 °C LM393DR marks LM393.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm393bidr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm393b.pdf"
  },
  {
    "mark": "UL26",
    "mpn": "USBLC6-2SC6",
    "mfr": "STMicroelectronics",
    "pkg": "SOT23-6L",
    "kind": "Cryptic SMD",
    "src": "ST DS4260 Rev 7 Table 6",
    "trap": "Two-line USB 2.0 ESD array + VBUS clamp; marking may be rotated 90° to indicate assembly plant. Four-line USBLC6-4SC6 marks UL46!",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/usblc6-2sc6/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/usblc6-2.pdf"
  },
  {
    "mark": "UL46",
    "mpn": "USBLC6-4SC6",
    "mfr": "STMicroelectronics",
    "pkg": "SOT23-6L",
    "kind": "Cryptic SMD",
    "src": "ST DocID11068 Rev 7 Table 4",
    "trap": "Four-line ESD protection in identical SOT23-6L body as UL26 (USBLC6-2SC6)—different internal diode routing!",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/usblc6-4sc6/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/usblc6-4.pdf"
  },
  {
    "mark": "EL24",
    "mpn": "ESDCAN24-2BLY",
    "mfr": "STMicroelectronics",
    "pkg": "SOT23-3L (TO-236)",
    "kind": "Cryptic SMD",
    "src": "ST DS11111 Rev 4 Table 5",
    "trap": "AEC-Q101 24 V dual-line CAN/LIN TVS (43 V max clamp). EN24 = ESDCAN01-2BLY, EC24 = ESDCAN04-2BLY, EC35 = ESDCAN06-2BLY.",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/esdcan24-2bly/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/esdcan24-2bl.pdf"
  },
  {
    "mark": "P75NF75",
    "mpn": "STP75NF75 / STP75NF75FP",
    "mfr": "STMicroelectronics",
    "pkg": "TO-220 / TO-220FP",
    "kind": "Shared Marking",
    "src": "ST STP75NF75 Rev 8",
    "trap": "Shared-marking trap: bare-metal-tab TO-220 (300 W) and plastic-isolated TO-220FP carry the EXACT same P75NF75 stamp—inspect tab in photos!",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stp75nf75/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stp75nf75.pdf"
  },
  {
    "mark": "3NF06L",
    "mpn": "STN3NF06L",
    "mfr": "STMicroelectronics",
    "pkg": "SOT-223",
    "kind": "Truncated MPN",
    "src": "ST DocID7798 Rev 9",
    "trap": "60 V logic-level N-channel MOSFET in SOT-223 (drops ST prefix).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stn3nf06l/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stn3nf06l.pdf"
  },
  {
    "mark": "6N95K5",
    "mpn": "STD6N95K5",
    "mfr": "STMicroelectronics",
    "pkg": "DPAK (TO-252)",
    "kind": "Truncated MPN",
    "src": "ST DS6666 Rev 6",
    "trap": "950 V SuperMESH5 MOSFET in DPAK (drops STD package prefix).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/std6n95k5/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/std6n95k5.pdf"
  },
  {
    "mark": "110N10F7",
    "mpn": "STL110N10F7",
    "mfr": "STMicroelectronics",
    "pkg": "PowerFLAT 5x6",
    "kind": "Truncated MPN",
    "src": "ST DS9392 Rev 6",
    "trap": "100 V STripFET F7 MOSFET in PowerFLAT 5x6 (siblings mark 90N10F7 and 130N6F7).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stl110n10f7/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stl110n10f7.pdf"
  },
  {
    "mark": "S4",
    "mpn": "SS34",
    "mfr": "Vishay General Semiconductor",
    "pkg": "SMC (DO-214AB)",
    "kind": "Cryptic SMD",
    "src": "Vishay 88751 datasheet",
    "trap": "3 A, 40 V Schottky rectifier in wide SMC (DO-214AB); verify body width because S4 also appears on smaller SMA/SMB parts from other makers.",
    "pageUrl": "https://www.partvane.com/parts/vishay/ss34/",
    "datasheetUrl": "https://www.vishay.com/docs/88751/ss32.pdf"
  },
  {
    "mark": "SFH617A-3",
    "mpn": "SFH617A-3X007T",
    "mfr": "Vishay Semiconductors",
    "pkg": "SMD-4 (Option 7)",
    "kind": "Shared Marking",
    "src": "Vishay 83740 marking diagram",
    "trap": "CTR group -3 is marked, whereas SMD lead-bend option X007 and T reel suffix are NOT marked; VDE logo appears only on X001 safety options.",
    "pageUrl": "https://www.partvane.com/parts/vishay-semiconductors/sfh617a-3x007t/",
    "datasheetUrl": "https://www.vishay.com/docs/83740/sfh617a.pdf"
  },
  {
    "mark": "23 / 1B",
    "mpn": "1N5231B / 1N5231BTR",
    "mfr": "onsemi",
    "pkg": "DO-35 axial (CASE 017AG)",
    "kind": "Two-line SMD",
    "src": "onsemi 1N5221B/D Rev 5",
    "trap": "5.1 V ±5% 500 mW Zener diode: prints prefix '23' over device code '1B' rather than spelling out 1N5231B.",
    "pageUrl": "https://www.partvane.com/parts/onsemi/1n5231b/",
    "datasheetUrl": "https://www.onsemi.com/download/data-sheet/pdf/1n5221b-d.pdf"
  },
  {
    "mark": "BR",
    "mpn": "2SB709A-R",
    "mfr": "Panasonic",
    "pkg": "SOT-23 / Mini3",
    "kind": "Cryptic SMD",
    "src": "Panasonic 2SB709A hFE rank table",
    "trap": "PNP transistor hFE rank code: BQ = -Q (160-260), BR = -R (210-340), BS = -S (290-460). Bands overlap, so multimeter hFE alone cannot separate Q and R!",
    "pageUrl": "https://www.partvane.com/obsolete/panasonic-2sb709a-hfe-rank/",
    "datasheetUrl": ""
  },
  {
    "mark": "MB10S",
    "mpn": "MB10S-13",
    "mfr": "Diodes Incorporated",
    "pkg": "MBS (4-pin bridge)",
    "kind": "Truncated MPN",
    "src": "Diodes Inc. MB10S datasheet",
    "trap": "Accompanied by a 3-char YMD date code where months Oct/Nov/Dec are letters O/N/D—an 'O' in month position means October, not year 2000!",
    "pageUrl": "https://www.partvane.com/parts/diodes-incorporated/mb10s/",
    "datasheetUrl": "https://www.diodes.com/assets/Datasheets/MB10S.pdf"
  },
  {
    "mark": "3MC5Q",
    "mpn": "LMQ66430MC5RXBRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-FCRLF-14 (RXB, 2.6x2.6 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSBV1F addendum (May 2026)",
    "trap": "36 V, 3 A, 5 V fixed/adj, 2.2 MHz MINT 2 buck. 3MC3Q = 3.3 V; 3MA5Q = 400 kHz; 2MC5Q = 2 A; 1MC5Q = 1 A.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmq66430mc5rxbrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmq66430-q1.pdf"
  },
  {
    "mark": "3MC3Q",
    "mpn": "LMQ66430MC3RXBRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-FCRLF-14 (RXB, 2.6x2.6 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSBV1F addendum (May 2026)",
    "trap": "36 V, 3 A, 3.3 V fixed/adj trim of LMQ66430-Q1 (5.0 V trim marks 3MC5Q).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmq66430mc5rxbrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmq66430-q1.pdf"
  },
  {
    "mark": "3MA5Q",
    "mpn": "LMQ66430MA5RXBRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-FCRLF-14 (RXB, 2.6x2.6 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSBV1F addendum (May 2026)",
    "trap": "400 kHz switching trim of 3 A, 5 V LMQ66430-Q1 (2.2 MHz trim marks 3MC5Q).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmq66430mc5rxbrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmq66430-q1.pdf"
  },
  {
    "mark": "CVR",
    "mpn": "LM5155QDSSRQ1 / LM5155QDSSTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-12 WF (DSS0012C, 3x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSAY4F addendum (Nov 2025)",
    "trap": "Wettable-flank, hiccup-disabled boost controller (MSL 2, Sn). 1CW enables hiccup (LM51551); 5155QU is non-wettable-flank (MSL 1)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5155qdssrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5155-q1.pdf"
  },
  {
    "mark": "1CW",
    "mpn": "LM51551QDSSRQ1 / LM51551QDSSTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-12 WF (DSS0012C, 3x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVSAY4F addendum (Nov 2025)",
    "trap": "Hiccup-mode overload protection ENABLED (wettable-flank WSON-12). Plain LM5155QDSSRQ1 (CVR) disables hiccup!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5155qdssrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5155-q1.pdf"
  },
  {
    "mark": "5155QU",
    "mpn": "LM5155QUDSSRQ1 / LM5155QUDSSTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-12 Non-WF (DSS0012B, 3x2 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNVSAY4F addendum (Nov 2025)",
    "trap": "Non-wettable-flank DSS0012B (MSL 1, NIPDAU); wettable-flank DSS0012C marks CVR (MSL 2, Sn).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5155qdssrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5155-q1.pdf"
  },
  {
    "mark": "1551QU",
    "mpn": "LM51551QUDSSRQ1 / LM51551QUDSSTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-12 Non-WF (DSS0012B, 3x2 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNVSAY4F addendum (Nov 2025)",
    "trap": "Non-wettable-flank hiccup-enabled LM51551-Q1 (MSL 1); wettable-flank version marks 1CW.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5155qdssrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5155-q1.pdf"
  },
  {
    "mark": "L5109Q",
    "mpn": "LM5109BQNGTRQ1 / LM5109BQNGTTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-8 (NGT, 4x4 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNVSAG6A addendum (Nov 2025)",
    "trap": "AEC-Q100 90 V, 1 A half-bridge gate driver in WSON-8 (MSL 1, Sn finish).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5109bqngtrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5109b-q1.pdf"
  },
  {
    "mark": "M74202Q",
    "mpn": "LM74202QPWPRQ1",
    "mfr": "Texas Instruments",
    "pkg": "HTSSOP-16 (PWP)",
    "kind": "Truncated MPN",
    "src": "TI SLVSFD0 addendum (Nov 2025)",
    "trap": "40 V, 2.2 A integrated ideal diode/eFuse; MSL Level 3 (168-hour floor life—verify dry-pack).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm74202qpwprq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm74202-q1.pdf"
  },
  {
    "mark": "1HB08F",
    "mpn": "TPS1HB08FQPWPRQ1",
    "mfr": "Texas Instruments",
    "pkg": "HTSSOP-16 (PWP)",
    "kind": "Truncated MPN",
    "src": "TI SLVSE16E addendum (Sep 2026)",
    "trap": "8 mOhm, 94 A fixed ILIM, Pin 5 = FLT fault output. Do NOT swap with 1HB08A/B (Pin 5 = ILIM) or 16 mOhm 1HB16AQ!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps1hb08fqpwprq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps1hb08-q1.pdf"
  },
  {
    "mark": "1HB08A",
    "mpn": "TPS1HB08AQPWPRQ1",
    "mfr": "Texas Instruments",
    "pkg": "HTSSOP-16 (PWP)",
    "kind": "Truncated MPN",
    "src": "TI SLVSE16E addendum (Sep 2026)",
    "trap": "8 mOhm Version A (6.4-32 A ILIM resistor on Pin 5; 1HB08B is 14-70 A; 1HB08F is 94 A fixed with Pin 5 = FLT).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps1hb08fqpwprq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps1hb08-q1.pdf"
  },
  {
    "mark": "1HB16AQ",
    "mpn": "TPS1HB16AQPWPRQ1",
    "mfr": "Texas Instruments",
    "pkg": "HTSSOP-16 (PWP)",
    "kind": "Truncated MPN",
    "src": "TI SLVSE17B addendum (Feb 2026)",
    "trap": "16 mOhm Version A (4.4-22 A ILIM, VOUT on Pins 6-8 only); 1HB08F is 8 mOhm with VOUT on Pins 6-11.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps1hb08fqpwprq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps1hb16-q1.pdf"
  },
  {
    "mark": "3S713AQ",
    "mpn": "TPD3S713AQRVCRQ1",
    "mfr": "Texas Instruments",
    "pkg": "WQFN-20 (RVC, 3x4 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLUSDH1B addendum (Nov 2025)",
    "trap": "A-suffix USB 2.0 18 V short-to-battery protector; earlier non-A TPD3S713QRVCRQ1 marks 3S713Q (different FAULT/OVP behavior).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tpd3s713aqrvcrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tpd3s713-q1.pdf"
  },
  {
    "mark": "3S713Q",
    "mpn": "TPD3S713QRVCRQ1",
    "mfr": "Texas Instruments",
    "pkg": "WQFN-20 (RVC, 3x4 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLUSDH1B addendum (Nov 2025)",
    "trap": "Base non-A variant of TPD3S713-Q1 (A-variant marks 3S713AQ).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tpd3s713aqrvcrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tpd3s713-q1.pdf"
  },
  {
    "mark": "1ONC",
    "mpn": "REF3433QDBVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SBAS901C addendum (Nov 2025)",
    "trap": "3.3 V REF34-Q1 in SOT-23-6 (EN + Kelvin Force/Sense): 1OLC = 2.5 V, 1OMC = 3.0 V, 1OOC = 4.096 V, 1OPC = 5.0 V. Not pin-compatible with REF35 (34EI)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ref3433qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ref34-q1.pdf"
  },
  {
    "mark": "2D8C",
    "mpn": "REF3433SQDBVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-5 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SBAS901C addendum (Nov 2025)",
    "trap": "5-pin SOT-23 3.3 V REF34S (no EN or Force/Sense pins); 6-pin REF3433QDBVRQ1 marks 1ONC.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ref3433qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ref34-q1.pdf"
  },
  {
    "mark": "2FV3",
    "mpn": "REF3433QDGKRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VSSOP-8 (DGK)",
    "kind": "Cryptic SMD",
    "src": "TI SBAS901C addendum (Nov 2025)",
    "trap": "8-pin VSSOP 3.3 V REF34-Q1 (2E93 = 2.5 V, 2FW3 = 3.0 V, 2FQ3 = 4.096 V, 2FX3 = 5.0 V).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ref3433qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ref34-q1.pdf"
  },
  {
    "mark": "34EI",
    "mpn": "REF35330QDBVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SNAS845 addendum (Nov 2025)",
    "trap": "3.3 V nanopower (650 nA) REF35-Q1 (34AI = 1.8 V, 34CI = 2.5 V, 34DI = 3.0 V, 34FI = 5.0 V). Pin 5 is NR cap, max VIN 6 V (NOT REF34 1ONC)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ref35330qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ref35-q1.pdf"
  },
  {
    "mark": "34AI",
    "mpn": "REF35180QDBVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SNAS845 addendum (Nov 2025)",
    "trap": "1.8 V nanopower REF35-Q1 (34BI = 1.25 V, 34EI = 3.3 V, 34FI = 5.0 V).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ref35330qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ref35-q1.pdf"
  },
  {
    "mark": "34CI",
    "mpn": "REF35250QDBVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SNAS845 addendum (Nov 2025)",
    "trap": "2.5 V nanopower REF35-Q1 in SOT-23-6 (34EI is 3.3 V).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ref35330qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ref35-q1.pdf"
  },
  {
    "mark": "P1753T",
    "mpn": "PCM1753TDBQRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-16 (DBQ)",
    "kind": "Truncated MPN",
    "src": "TI SLES254D addendum (Nov 2025)",
    "trap": "3-wire SPI-controlled 24-bit 192 kHz stereo DAC (MSL 3); P1754Q is hardware-controlled PCM1754TDBQRQ1 (Pins 13-15 differ!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/pcm1753tdbqrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/pcm1753-q1.pdf"
  },
  {
    "mark": "P1754Q",
    "mpn": "PCM1754TDBQRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-16 (DBQ)",
    "kind": "Truncated MPN",
    "src": "TI SLES254D addendum (Nov 2025)",
    "trap": "Hardware-controlled sibling of P1753T (Pins 12-15 are TEST/DEMP/MUTE/FMT instead of ZEROL/MD/MC/ML).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/pcm1753tdbqrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/pcm1753-q1.pdf"
  },
  {
    "mark": "UB935",
    "mpn": "DS90UB935TRHBRQ1 / DS90UB935TRHBTQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-32 (RHB, 5x5 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNLS605C addendum (Oct 2025)",
    "trap": "3 Gbps FPD-Link III CSI-2 serializer; 1.8 V core & PDB (NOT 3.3 V tolerant), MSL 3 (168 hours).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ds90ub935trhbrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90ub935-q1.pdf"
  },
  {
    "mark": "6507",
    "mpn": "SN6507DGQR",
    "mfr": "Texas Instruments",
    "pkg": "HVSSOP-10 (DGQ, 3x3 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLLSFM0A addendum (Nov 2025)",
    "trap": "36 V, 0.5 A push-pull transformer driver with duty-cycle control (catalog -55..125 C; verify reel label vs automotive SN6507-Q1).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn6507dgqr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn6507.pdf"
  },
  {
    "mark": "34W5",
    "mpn": "SN74LVC1G17QDBVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-5 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SCES663E addendum (Oct 2026)",
    "trap": "One of four authorized TI markings for SN74LVC1G17QDBVRQ1 (34W5, 3NQH, 3VRF, C17O); SC70-5 DCK marks C7J/C7O, SON-6 DRY marks HM.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn74lvc1g17qdbvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn74lvc1g17-q1.pdf"
  },
  {
    "mark": "HCS74Q",
    "mpn": "SN74HCS74QDYYRQ1 / QDRQ1 / QPWRQ1 / QBQARQ1",
    "mfr": "Texas Instruments",
    "pkg": "DYY / SOIC-14 / TSSOP-14 / WQFN-14",
    "kind": "Shared Marking",
    "src": "TI SCES894E addendum (Oct 2026)",
    "trap": "Shared-marking trap: DYY SOT-23-THIN (2.0x4.2 mm), SOIC-14 D (8.7x3.9 mm), TSSOP-14 PW (5.0x4.4 mm) and WQFN-14 BQA (3.0x2.5 mm) ALL print HCS74Q!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn74hcs74qdyyrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn74hcs74-q1.pdf"
  },
  {
    "mark": "AX8T245Q",
    "mpn": "CAXC8T245QRHLRQ1 / CAXC8T245QWRGYRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-24 (RHL / WRGY, 5.5x3.5 mm)",
    "kind": "Shared Marking",
    "src": "TI SCES892D addendum (Jan 2024)",
    "trap": "Shared-marking trap: non-wettable QRHLRQ1 (1000/reel, MSL 1) and wettable-flank QWRGYRQ1 (3000/reel, MSL 2) BOTH print AX8T245Q — check reel label!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/caxc8t245qrhlrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn74axc8t245-q1.pdf"
  },
  {
    "mark": "1HM",
    "mpn": "CAXC2T245QRSWRQ1",
    "mfr": "Texas Instruments",
    "pkg": "UQFN-10 (RSW, 1.8x1.4 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SCES890A addendum",
    "trap": "2-bit dual-supply 0.65-3.6 V automotive bus transceiver (SN74AXC2T245-Q1) in 1.8x1.4 mm UQFN-10 (MSL 1, 3000/reel).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/caxc8t245qrhlrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn74axc2t245-q1.pdf"
  },
  {
    "mark": "AM2632C",
    "mpn": "AM2632COKFHMZCZRQ1 / AM2632COKFHAZCZR",
    "mfr": "Texas Instruments",
    "pkg": "NFBGA-324 (ZCZ, 15x15 mm)",
    "kind": "Shared Marking",
    "src": "TI SPRSP74F addendum (Oct 2026)",
    "trap": "All 8 AM2632 SR1.1 orderables print AM2632C on line 1! Must verify line 2 for OKFHMZCZRQ1 (Enhanced Analog + ASIL-D + HSM + -40..150 C Q1) vs HAZCZR (-40..105 C). MSL 3.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/am2632cokfhmzczrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/am2632-q1.pdf"
  },
  {
    "mark": "7B8401",
    "mpn": "TPS7B8401QWDRBRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VSON-8 WF (DRB, 3x3 mm)",
    "kind": "Truncated MPN",
    "src": "TI SBVS361C addendum (Nov 2026)",
    "trap": "Adjustable 1.2-18 V, 40 V, 150 mA LDO (Pin 2 = FB, MSL 2). Fixed trims 7B8433 (3.3 V), 7B8450 (5.0 V) and 7B8480 make Pin 2 = NC!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps7b8401qwdrbrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps7b84-q1.pdf"
  },
  {
    "mark": "7B8433",
    "mpn": "TPS7B8433QWDRBRQ1 / TPS7B8433QDCYRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VSON-8 (DRB) / SOT-223-4 (DCY)",
    "kind": "Shared Marking",
    "src": "TI SBVS361C addendum (Nov 2026)",
    "trap": "Fixed 3.3 V TPS7B84-Q1 (printed on both 3x3 mm VSON-8 DRB and SOT-223-4 DCY); do not place on adjustable 7B8401 feedback-divider boards.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps7b8401qwdrbrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps7b84-q1.pdf"
  },
  {
    "mark": "7B8450",
    "mpn": "TPS7B8450QWDRBRQ1 / TPS7B8450QDCYRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VSON-8 (DRB) / SOT-223-4 (DCY)",
    "kind": "Shared Marking",
    "src": "TI SBVS361C addendum (Nov 2026)",
    "trap": "Fixed 5.0 V TPS7B84-Q1 (Pin 2 = NC on DRB-8; adjustable version marks 7B8401).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps7b8401qwdrbrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps7b84-q1.pdf"
  },
  {
    "mark": "7B8750",
    "mpn": "TPS7B8750QDDARQ1 / TPS7B8750QKVURQ1",
    "mfr": "Texas Instruments",
    "pkg": "HSOIC-8 (DDA) / TO-252-5 (KVU)",
    "kind": "Shared Marking",
    "src": "TI SBVS363B addendum (Nov 2025)",
    "trap": "Shared-marking trap: 8-pin HSOIC PowerPAD (DDA, MSL 2 NIPDAU) and 5-pin TO-252 (KVU, MSL 3 Sn) BOTH print 7B8750! Fixed 3.3 V sibling marks 7B8733.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps7b8750qddarq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps7b87-q1.pdf"
  },
  {
    "mark": "7B8733",
    "mpn": "TPS7B8733QDDARQ1 / TPS7B8733QKVURQ1",
    "mfr": "Texas Instruments",
    "pkg": "HSOIC-8 (DDA) / TO-252-5 (KVU)",
    "kind": "Shared Marking",
    "src": "TI SBVS363B addendum (Nov 2025)",
    "trap": "Fixed 3.3 V, 500 mA TPS7B87-Q1 LDO (5.0 V trim marks 7B8750; DDA is MSL 2, KVU is MSL 3).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps7b8750qddarq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps7b87-q1.pdf"
  },
  {
    "mark": "15OX",
    "mpn": "TPS92515QDGQRQ1 / TPS92515QDGQTQ1",
    "mfr": "Texas Instruments",
    "pkg": "HVSSOP-10 PowerPAD (DGQ)",
    "kind": "Cryptic SMD",
    "src": "TI SLUSBZ6A addendum",
    "trap": "42 V AEC-Q100 2 A buck LED driver (MSL 2). One-letter trap: 15QX = 65 V HV-Q1, 15NX = 42 V non-auto catalog, 15PX = 65 V non-auto catalog!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps92515qdgqrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps92515-q1.pdf"
  },
  {
    "mark": "15QX",
    "mpn": "TPS92515HVQDGQRQ1 / TPS92515HVQDGQTQ1",
    "mfr": "Texas Instruments",
    "pkg": "HVSSOP-10 PowerPAD (DGQ)",
    "kind": "Cryptic SMD",
    "src": "TI SLUSBZ6A addendum",
    "trap": "65 V HV AEC-Q100 buck LED driver; standard 42 V TPS92515QDGQRQ1 marks 15OX (will fail above 45 V abs max).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps92515qdgqrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps92515-q1.pdf"
  },
  {
    "mark": "15NX",
    "mpn": "TPS92515DGQR / TPS92515DGQT",
    "mfr": "Texas Instruments",
    "pkg": "HVSSOP-10 PowerPAD (DGQ)",
    "kind": "Cryptic SMD",
    "src": "TI SLUSBZ6A addendum",
    "trap": "Catalog (non-AEC-Q100) 42 V TPS92515; reject at automotive IQC where 15OX (TPS92515QDGQRQ1) is required!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps92515qdgqrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps92515-q1.pdf"
  },
  {
    "mark": "15PX",
    "mpn": "TPS92515HVDGQR / TPS92515HVDGQT",
    "mfr": "Texas Instruments",
    "pkg": "HVSSOP-10 PowerPAD (DGQ)",
    "kind": "Cryptic SMD",
    "src": "TI SLUSBZ6A addendum",
    "trap": "Catalog (non-AEC-Q100) 65 V HV TPS92515HV; automotive 65 V Q1 version marks 15QX.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps92515qdgqrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps92515-q1.pdf"
  },
  {
    "mark": "92662AQ",
    "mpn": "TPS92662AQPHPRQ1",
    "mfr": "Texas Instruments",
    "pkg": "HTQFP-48 PowerPAD (PHP, 7x7 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLUSDV6A addendum (Oct 2025)",
    "trap": "A-version 12-switch LED matrix manager with clock-drive EMI trim; MSL Level 3 (168-hour floor life — verify dry-pack seal & HIC).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps92662aqphprq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps92662a-q1.pdf"
  },
  {
    "mark": "GV",
    "mpn": "TPS3703A7330DSERQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-6 (DSE, 1.5x1.5 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SBVS344D addendum",
    "trap": "3.30 V +/-7% OV/UV window reset IC (Delay A: 10/200 ms, MSL 1). Tighter +/-4% 3.30 V marks AE; 1.80 V +/-7% marks H2; 5.00 V +/-7% Delay C marks CF.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3703a7330dserq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3703-q1.pdf"
  },
  {
    "mark": "AE",
    "mpn": "TPS3703A4330DSERQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-6 (DSE, 1.5x1.5 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SBVS344D addendum",
    "trap": "3.30 V +/-4% OV/UV window supervisor in 1.5x1.5 mm WSON-6 (+/-7% TPS3703A7330DSERQ1 marks GV).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3703a7330dserq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3703-q1.pdf"
  },
  {
    "mark": "L9",
    "mpn": "TPS3703A7250DSERQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-6 (DSE, 1.5x1.5 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SBVS344D addendum (Nov 2025)",
    "trap": "2.50 V +/-7% window OV/UV supervisor in 1.5x1.5 mm WSON-6 (do not load onto 3.30 V GV rails!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3703a7330dserq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3703-q1.pdf"
  },
  {
    "mark": "H2",
    "mpn": "TPS3703A7180DSERQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-6 (DSE, 1.5x1.5 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SBVS344D addendum",
    "trap": "1.80 V +/-7% OV/UV window supervisor in 1.5x1.5 mm WSON-6 (do NOT place on 3.3 V GV rails!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3703a7330dserq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3703-q1.pdf"
  },
  {
    "mark": "11B",
    "mpn": "TPS22965NQWDSGRQ1 / TPS22965NQWDSGTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-8 WF (DSG, 2x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSCI3E addendum (Jul 2022)",
    "trap": "4 A, 16 mOhm wettable-flank load switch WITHOUT Quick Output Discharge (N-suffix, MSL 2 Sn). 11A enables QOD pulldown when OFF; ZDXI lacks wettable flanks!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps22965nqwdsgrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps22965-q1.pdf"
  },
  {
    "mark": "11A",
    "mpn": "TPS22965QWDSGRQ1 / TPS22965QWDSGTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-8 WF (DSG, 2x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSCI3E addendum (Jul 2022)",
    "trap": "4 A wettable-flank load switch WITH Quick Output Discharge enabled when OFF — will discharge pre-biased/OR'ed rails if substituted for 11B (NQWDSGRQ1)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps22965nqwdsgrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps22965-q1.pdf"
  },
  {
    "mark": "ZDXI",
    "mpn": "TPS22965NTDSGRQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-8 Non-WF (DSG, 2x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSCI3E addendum (Jul 2022)",
    "trap": "Non-wettable-flank NIPDAU version without QOD (ZYE = non-WF WITH QOD); wettable-flank Grade-1 NQWDSGRQ1 marks 11B.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps22965nqwdsgrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps22965-q1.pdf"
  },
  {
    "mark": "ZYE",
    "mpn": "TPS22965TDSGRQ1 / TPS22965TDSGTQ1",
    "mfr": "Texas Instruments",
    "pkg": "WSON-8 Non-WF (DSG, 2x2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSCI3E addendum (Jul 2022)",
    "trap": "Non-wettable-flank NIPDAU version WITH QOD enabled (wettable-flank QOD version marks 11A).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps22965nqwdsgrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps22965-q1.pdf"
  },
  {
    "mark": "ZFNR",
    "mpn": "TPS22860DBVR / TPS22860DBVRG4",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSD04 addendum",
    "trap": "2 nA ultra-low-leakage 200 mA load switch in 6-pin SOT-23 (MSL 1); cryptic ZFNR code bears zero resemblance to TPS22860.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps22860dbvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps22860.pdf"
  },
  {
    "mark": "PS63020",
    "mpn": "TPS63020DSJR / TPS63020DSJT",
    "mfr": "Texas Instruments",
    "pkg": "VSON-14 (DSJ, 3x4 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLVS916I addendum (Nov 2025)",
    "trap": "Adjustable 1.2-5.5 V, 4 A-switch buck-boost (Pin 3 = FB divider, MSL 1); fixed 3.3 V TPS63021DSJR marks PS63021 (Pin 3 ties directly to VOUT)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps63020dsjr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps63020.pdf"
  },
  {
    "mark": "PS63021",
    "mpn": "TPS63021DSJR / TPS63021DSJT",
    "mfr": "Texas Instruments",
    "pkg": "VSON-14 (DSJ, 3x4 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLVS916I addendum (Nov 2025)",
    "trap": "Fixed 3.3 V sibling of TPS63020 in identical 14-pin DSJ VSON; will misregulate if placed on an adjustable PS63020 resistor-divider PCB!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps63020dsjr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps63020.pdf"
  },
  {
    "mark": "30718",
    "mpn": "TPS3307-18DR / TPS3307-18D",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLVS199C addendum",
    "trap": "Triple supervisor for 3.3 V + 1.8 V + adj in SOIC-8 (MSL 1). 30725 = 3.3 V/2.5 V/adj; 30733 = 5.0 V/3.3 V/adj; HVSSOP-8 DGN marks AAP.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3307-18dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3307.pdf"
  },
  {
    "mark": "AAP",
    "mpn": "TPS3307-18DGNR / TPS3307-18DGN",
    "mfr": "Texas Instruments",
    "pkg": "HVSSOP-8 / MSOP-8 (DGN)",
    "kind": "Cryptic SMD",
    "src": "TI SLVS199C addendum",
    "trap": "HVSSOP-8 version of TPS3307-18 (AAQ = TPS3307-25DGN, AAR = TPS3307-33DGN; SOIC-8 version marks 30718).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3307-18dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3307.pdf"
  },
  {
    "mark": "U282Q",
    "mpn": "UCC27282QDRCTQ1 / QDRCRQ1 / QDRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VSON-10 (DRC, 3x3 mm) / SOIC-8 (D)",
    "kind": "Shared Marking",
    "src": "TI SLUSDN5D addendum (Aug 2026)",
    "trap": "Shared-marking trap: 10-pin VSON DRC (has Pin 6 EN; DRCTQ1=250/reel, DRCRQ1=3000/reel) AND 8-pin SOIC D (NO EN pin) BOTH print U282Q! HSOIC-8 DDA prints 27282Q.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc27282qdrctq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc27282-q1.pdf"
  },
  {
    "mark": "5350MCQ",
    "mpn": "UCC5350MCQDWVRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 wide 8.5 mm (DWV)",
    "kind": "Truncated MPN",
    "src": "TI SLUSE29G addendum (Jan 2025)",
    "trap": "5 kVRMS wide-body DWV-8 isolated gate driver with Active Miller Clamp (Pin 7 = CLAMP) & 12 V UVLO; MSL Level 3 (168 hours).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc5350mcqdwvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc5350-q1.pdf"
  },
  {
    "mark": "5350Q",
    "mpn": "UCC5350MCQDRQ1 / UCC5350SBQDRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 narrow 4 mm (D)",
    "kind": "Shared Marking",
    "src": "TI SLUSE29G addendum (Jan 2025)",
    "trap": "Dangerous shared-marking trap: narrow SOIC-8 Miller-Clamp 12V-UVLO (MCQDRQ1, MSL 2) and Split-Output 8V-UVLO (SBQDRQ1, MSL 3) BOTH print 5350Q! Check TI reel barcode!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc5350mcqdwvrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc5350-q1.pdf"
  },
  {
    "mark": "LP8752",
    "mpn": "LP875230DRNFRQ1 / LP8752x-Q1 family",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-26 (RNF)",
    "kind": "Shared Marking",
    "src": "TI SNVSB23 addendum (Nov 2025)",
    "trap": "Every LP87521/22/23/24/25 OTP spin prints LP8752 on line 1—wrong OTP suffix (e.g. 30C/30E/24B instead of 30D) changes SoC startup rail voltages!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lp875230drnfrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lp87523-q1.pdf"
  },
  {
    "mark": "EL61",
    "mpn": "ESDA6V1L",
    "mfr": "STMicroelectronics",
    "pkg": "SOT23-3L",
    "kind": "Cryptic SMD",
    "src": "ST ESDAL datasheet marking table",
    "trap": "Dual unidirectional 6.1 V VBR (5.25 V VRM, 300 W, 140 pF) Transil ESD array in SOT23-3L; too high capacitance for USB 2.0 HS (use UL26 / USBLC6-2SC6).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/esda6v1l/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/esdal.pdf"
  },
  {
    "mark": "E61",
    "mpn": "ESDA6V1W5",
    "mfr": "STMicroelectronics",
    "pkg": "SOT323-5L (SC-70-5)",
    "kind": "Cryptic SMD",
    "src": "ST ESDAxxxWx datasheet",
    "trap": "4-line unidirectional 6.1 V VBR (3 V VRM, 90 pF) Transil array in 5-pin SOT-323; do not confuse with 3-pin SOT-23 EL61 (ESDA6V1L).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/esda6v1w5/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/esdaxxxwx.pdf"
  },
  {
    "mark": "L1",
    "mpn": "ESDALC6V1-1U2",
    "mfr": "STMicroelectronics",
    "pkg": "ST0201 (0.6x0.3 mm)",
    "kind": "Cryptic SMD",
    "src": "ST ESDALC6V1-1U2 datasheet",
    "trap": "Ultra-miniature 0201 single-line unidirectional 6.1 V TVS (12 pF typ, 100 nA max at 3 V); 2-char code L1 requires verifying 0.6 x 0.3 mm ST0201 body.",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/esdalc6v1-1u2/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/esdalc6v1-1u2.pdf"
  },
  {
    "mark": "F",
    "mpn": "USBLC6-2P6",
    "mfr": "STMicroelectronics",
    "pkg": "SOT-666 (1.6x1.6 mm)",
    "kind": "Cryptic SMD",
    "src": "ST DS4260 Rev 7 Table 6",
    "trap": "Single-letter 'F' marks the 6-pin SOT-666 version of USBLC6-2 (3.5 pF max USB 2.0 ESD); larger SOT23-6L USBLC6-2SC6 marks UL26.",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/usblc6-2p6/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/usblc6-2.pdf"
  },
  {
    "mark": "3N150",
    "mpn": "STFW3N150 / STP3N150 / STW3N150",
    "mfr": "STMicroelectronics",
    "pkg": "TO-3PF / TO-220 / TO-247",
    "kind": "Shared Marking",
    "src": "ST STFW3N150 datasheet",
    "trap": "1500 V, 2.5 A PowerMESH MOSFET drops package prefix on silicon: verify fully isolated TO-3PF (STFW3N150) vs non-isolated TO-220/TO-247 tab!",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stfw3n150/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stfw3n150.pdf"
  },
  {
    "mark": "H3N150",
    "mpn": "STH3N150-2",
    "mfr": "STMicroelectronics",
    "pkg": "H2PAK-2 (SMD)",
    "kind": "Truncated MPN",
    "src": "ST STH3N150-2 datasheet",
    "trap": "1500 V, 2.5 A PowerMESH N-MOSFET in surface-mount H2PAK-2 (2-lead + tab; drops ST prefix and -2 lead suffix).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/sth3n150-2/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/sth3n150-2.pdf"
  },
  {
    "mark": "220N6F7",
    "mpn": "STL220N6F7",
    "mfr": "STMicroelectronics",
    "pkg": "PowerFLAT 5x6",
    "kind": "Truncated MPN",
    "src": "ST STL220N6F7 datasheet",
    "trap": "60 V, 1.4 mOhm max (120 A) STripFET F7 MOSFET in 5x6 mm PowerFLAT (drops STL prefix).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stl220n6f7/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stl220n6f7.pdf"
  },
  {
    "mark": "26NM60N",
    "mpn": "STP26NM60N / STW26NM60N / STF26NM60N",
    "mfr": "STMicroelectronics",
    "pkg": "TO-220 / TO-247 / TO-220FP",
    "kind": "Shared Marking",
    "src": "ST STP26NM60N datasheet",
    "trap": "Shared-marking trap: TO-220 (STP26NM60N), TO-247 (STW26NM60N) and isolated TO-220FP (STF26NM60N) all stamp 26NM60N — check body width & tab isolation!",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stp26nm60n/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stp26nm60n.pdf"
  },
  {
    "mark": "W4N150",
    "mpn": "STW4N150",
    "mfr": "STMicroelectronics",
    "pkg": "TO-247",
    "kind": "Truncated MPN",
    "src": "ST STW4N150 datasheet",
    "trap": "1500 V, 4 A (7 Ohm max, 160 W) PowerMESH MOSFET in TO-247 (retains 'W' TO-247 code, drops ST).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stw4n150/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stw4n150.pdf"
  },
  {
    "mark": "9N150",
    "mpn": "STW9N150",
    "mfr": "STMicroelectronics",
    "pkg": "TO-247",
    "kind": "Truncated MPN",
    "src": "ST STW9N150 Rev 3 (Jan 2026)",
    "trap": "1500 V, 8 A (2.5 Ohm max, 320 W) PowerMESH MOSFET in TO-247 (drops STW prefix).",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/stw9n150/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/stw9n150.pdf"
  },
  {
    "mark": "30725",
    "mpn": "TPS3307-25DR / TPS3307-25D",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLVS199C addendum",
    "trap": "Triple supervisor for 3.3 V + 2.5 V (2.25 V trip) + adj in SOIC-8 — will hold a 1.8 V core rail in permanent reset if swapped for 30718!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3307-18dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3307.pdf"
  },
  {
    "mark": "30733",
    "mpn": "TPS3307-33DR / TPS3307-33D",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLVS199C addendum",
    "trap": "Triple supervisor for 5.0 V (4.55 V trip) + 3.3 V (2.93 V trip) + adj in SOIC-8 (HVSSOP-8 marks AAR).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps3307-18dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps3307.pdf"
  },
  {
    "mark": "27282Q",
    "mpn": "UCC27282QDDARQ1 / UCC27282QDDAQ1",
    "mfr": "Texas Instruments",
    "pkg": "SO PowerPAD-8 (DDA)",
    "kind": "Truncated MPN",
    "src": "TI SLUSDN5D addendum (Aug 2026)",
    "trap": "8-pin HSOIC PowerPAD version of UCC27282-Q1 (omits the EN pin found on 10-pin VSON U282Q; MSL 2).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc27282qdrctq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc27282-q1.pdf"
  },
  {
    "mark": "A1381E",
    "mpn": "KSA1381ESTU",
    "mfr": "onsemi",
    "pkg": "TO-126-3LD (Case 340AS)",
    "kind": "Truncated MPN",
    "src": "onsemi KSA1381/D Rev. 2 (Apr 2025)",
    "trap": "Trailing E identifies the hFE 100-200 bin; check standard lead (-S-) vs short-lead (-STS-) TO-126.",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ksa1381estu/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ksa1381-d.pdf"
  },
  {
    "mark": "72630Q",
    "mpn": "LM72630QRRXRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-29 (RRX, 6x6 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNVSCT6 addendum (Sep 2026)",
    "trap": "70 V / 3 A I2C CC-CV automotive buck (MSL 2, RoHS Exempt); requires external 8 mOhm sense resistor and 22 uF VDDA cap.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm72630qrrxrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm72630-q1.pdf"
  },
  {
    "mark": "H120Q",
    "mpn": "TPS1HC120CQDYCRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOT-5X3-8 (DYC, 2.1x1.6 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSFW1A addendum (Jul 2026)",
    "trap": "C-version 120 mOhm automotive high-side switch (Pin 5 = FLT2 open-load); D-version replaces Pin 5 with analog SNS.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps1hc120cqdycrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps1hc120-q1.pdf"
  },
  {
    "mark": "U33410",
    "mpn": "UCC33410RAQR",
    "mfr": "Texas Instruments",
    "pkg": "VSON-FCRLF-12 (RAQ, 4x5 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLUSFK5A addendum (Aug 2026)",
    "trap": "1.0 W 3 kVRMS isolated 3.3/3.7 V DC/DC module; strict MSL 3 (168 h) handling required; SEL pin selects 3.3 V vs 3.7 V.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc33410raqr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc33410.pdf"
  },
  {
    "mark": "UCC2895DW",
    "mpn": "UCC2895DWTR / UCC2895DW",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-20 (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLUS157Q addendum (Sep 2026)",
    "trap": "Industrial -40..85 C phase-shift PWM (DWTR reel is NRND; DW 25/tube is Active; MSL 2). Commercial 0..70 C marks UCC3895DW.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc2895dwtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc3895.pdf"
  },
  {
    "mark": "UCC2895",
    "mpn": "UCC2895PWTR / UCC2895PW",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-20 (PW)",
    "kind": "Truncated MPN",
    "src": "TI SLUS157Q addendum (Sep 2026)",
    "trap": "NRND TSSOP-20 (6.5x4.4 mm) industrial phase-shift PWM (MSL 2); not footprint-compatible with wide SOIC-20 UCC2895DW.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc2895dwtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc3895.pdf"
  },
  {
    "mark": "TPIC6A595",
    "mpn": "TPIC6A595DWR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-24 (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLIS005C addendum (Sep 2026)",
    "trap": "Active 2000/reel SOIC-24 DWR (MSL 1); tube codes TPIC6A595DW / DWG4 are Obsolete. Do not confuse with 20-pin PDIP TPIC6A595NE.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tpic6a595dwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tpic6a595.pdf"
  },
  {
    "mark": "AMC1200B",
    "mpn": "AMC1200BDWVR / AMC1200BDWV",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 Wide (DWV)",
    "kind": "Truncated MPN",
    "src": "TI SBAS542D addendum (Feb 2026)",
    "trap": "4250 VPEAK wide SOIC-8 DWV (MSL 2, 1-year floor life); gullwing DUB package marks 1200B and drops to MSL 3/MSL 4.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/amc1200bdwvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/amc1200.pdf"
  },
  {
    "mark": "1200B",
    "mpn": "AMC1200BDUBR / AMC1200BDUB",
    "mfr": "Texas Instruments",
    "pkg": "SOP-8 Gullwing (DUB)",
    "kind": "Truncated MPN",
    "src": "TI SBAS542D addendum (Feb 2026)",
    "trap": "Gullwing DUB 4250 VPEAK isolation amp: reel DUBR is MSL 3 (168 h) while tube DUB is MSL 4 (72 h floor life!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/amc1200bdwvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/amc1200.pdf"
  },
  {
    "mark": "AMC1200",
    "mpn": "AMC1200SDUBR / AMC1200SDUB",
    "mfr": "Texas Instruments",
    "pkg": "SOP-8 Gullwing (DUB)",
    "kind": "Truncated MPN",
    "src": "TI SBAS542D addendum (Feb 2026)",
    "trap": "Standard 4000 VPEAK isolation grade (lower than 4250 VPEAK 1200B/AMC1200B); reel is MSL 3 and tube is MSL 4.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/amc1200bdwvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/amc1200.pdf"
  },
  {
    "mark": "VP1781",
    "mpn": "SN65HVD1781DR / SN65HVD1781D",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS877H addendum (Nov 2025)",
    "trap": "1 Mbps +/-70 V fault-protected RS-485 (320 nodes, MSL 1); do not mix with VP1782 (10 Mbps, only +/-30 V bus fault!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd1781dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd1781.pdf"
  },
  {
    "mark": "VP1780",
    "mpn": "SN65HVD1780DR / SN65HVD1780D",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS877H addendum (Nov 2025)",
    "trap": "Slew-limited 115 kbps +/-70 V fault-protected RS-485 (320 nodes); shares SOIC-8 pinout with VP1781 (1 Mbps).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd1781dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd1781.pdf"
  },
  {
    "mark": "VP1782",
    "mpn": "SN65HVD1782DR / SN65HVD1782D",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS877H addendum (Nov 2025)",
    "trap": "10 Mbps RS-485 variant—WARNING: bus fault rating drops from +/-70 V to +/-30 V and node count drops from 320 to 64!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd1781dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd1781.pdf"
  },
  {
    "mark": "NCV5705B",
    "mpn": "NCV5705BDR2G",
    "mfr": "onsemi",
    "pkg": "SOIC-8 NB (Case 751-07)",
    "kind": "Truncated MPN",
    "src": "onsemi NCV5705B/D Rev. 3 (Mar 2022)",
    "trap": "AEC-Q100 automotive +4/-6 A IGBT driver with DESAT & VREF (MSL 1); industrial version marks NCD5705B.",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ncv5705bdr2g/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ncv5705b-d.pdf"
  },
  {
    "mark": "NCD5705B",
    "mpn": "NCD5705BDR2G",
    "mfr": "onsemi",
    "pkg": "SOIC-8 NB (Case 751-07)",
    "kind": "Truncated MPN",
    "src": "onsemi NCV5705B/D Rev. 3 (Mar 2022)",
    "trap": "Industrial grade SOIC-8 +4/-6 A IGBT driver; automotive PPAP builds require NCV5705B.",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ncv5705bdr2g/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ncv5705b-d.pdf"
  },
  {
    "mark": "57252",
    "mpn": "NCV57252DWR2G / NCD57252DWR2G",
    "mfr": "onsemi",
    "pkg": "SOIC-16 WB (Case 751G-03)",
    "kind": "Shared Marking",
    "src": "onsemi NCD57252/D Rev. 5 (Jun 2023)",
    "trap": "Shared mark: automotive NCV57252DWR2G and industrial NCD57252DWR2G both print 57252 on line 1 (5 kVRMS, 12.9 V IGBT UVLO)! Check reel barcode for AEC-Q100.",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ncv57252dwr2g/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ncd57252-d.pdf"
  },
  {
    "mark": "57253",
    "mpn": "NCV57253DWR2G / NCD57253DWR2G",
    "mfr": "onsemi",
    "pkg": "SOIC-16 WB (Case 751G-03)",
    "kind": "Shared Marking",
    "src": "onsemi NCD57252/D Rev. 5 (Jun 2023)",
    "trap": "Shared mark between NCV/NCD57253 (5 kVRMS, +/-6.5 A, 9.1 V MOSFET UVLO—do not mix with 12.9 V IGBT UVLO 57252).",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ncv57252dwr2g/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ncd57252-d.pdf"
  },
  {
    "mark": "NV74 46-0",
    "mpn": "NCV7446MW0R2G",
    "mfr": "onsemi",
    "pkg": "DFNW14 (4.5x3.0 mm)",
    "kind": "Two-line SMD",
    "src": "onsemi NCV7446/D Rev. 3 (Nov 2025)",
    "trap": "Two-line marking (NV74 over 46-0) for dual 5 Mbps AEC-Q100 CAN FD transceiver; no VIO pin (VCC1/VCC2 = 5 V).",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ncv7446mw0r2g/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ncv7446-d.pdf"
  },
  {
    "mark": "LMD18200T",
    "mpn": "LMD18200T/NOPB / LMD18200T/LF14",
    "mfr": "Texas Instruments",
    "pkg": "TO-220-11 (NDJ)",
    "kind": "Truncated MPN",
    "src": "TI SNVS091F addendum (Nov 2025)",
    "trap": "3 A / 55 V DMOS H-bridge; legacy LMD prefix follows National Semiconductor 6-week date codes, and mounting tab connects to Pin 7 GND.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmd18200t-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmd18200.pdf"
  },
  {
    "mark": "MSPM0 G3507S",
    "mpn": "MSPM0G3507SRHBR",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-32 (RHB, 5x5 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLASEX6C addendum (Apr 2026)",
    "trap": "80 MHz Cortex-M0+ CAN-FD MCU (128 KB flash); 48-LQFP/64-LQFP mark M0G3507S, 28-VSSOP marks G3507S, and 64 KB MSPM0G3506 marks G3506S.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/mspm0g3507srhbr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/mspm0g3507.pdf"
  },
  {
    "mark": "25751D BG",
    "mpn": "TPS25751DREFR",
    "mfr": "Texas Instruments",
    "pkg": "WQFN-38 (REF, 4x6 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLVSH93A addendum (Feb 2026)",
    "trap": "USB-IF PD 3.1 controller with integrated 20 V / 5 A bi-dir PPHV switch; 32-VQFN TPS25751SRSMR marks 25751S / BG and drives external FETs.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps25751drefr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps25751.pdf"
  },
  {
    "mark": "25751S BG",
    "mpn": "TPS25751SRSMR",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-32 (RSM, 4x4 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLVSH93A addendum (Feb 2026)",
    "trap": "External-FET gate-driver version (32-VQFN) of USB PD 3.1 controller; not drop-in for 38-WQFN TPS25751DREFR (marked 25751D / BG).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps25751drefr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps25751.pdf"
  },
  {
    "mark": "UCC21750Q",
    "mpn": "UCC21750QDWRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLUSDH9D addendum (Aug 2025)",
    "trap": "AEC-Q100 Grade 1 5.7 kVRMS +/-10 A SiC/IGBT driver (MSL 3); tube option UCC21750QDWQ1 is Obsolete while 2000/reel QDWRQ1 is Active.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc21750qdwrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc21750-q1.pdf"
  },
  {
    "mark": "ISO1042Q1",
    "mpn": "ISO1042QDWRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLLSFA5B addendum (Feb 2026)",
    "trap": "Reinforced 5 kVRMS / 10 kVPK surge isolated 5 Mbps CAN FD transceiver (MSL 3); basic-isolation ISO1042BQDWRQ1 marks ISO1042BQ1 (6 kVPK).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso1042qdwrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso1042-q1.pdf"
  },
  {
    "mark": "ISO1042BQ1",
    "mpn": "ISO1042BQDWRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLLSFA5B addendum (Feb 2026)",
    "trap": "Basic-isolation (6 kVPK surge) variant of ISO1042-Q1; reinforced designs require ISO1042QDWRQ1 (10 kVPK surge, marked ISO1042Q1).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso1042qdwrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso1042-q1.pdf"
  },
  {
    "mark": "1212",
    "mpn": "ISO1212DBQR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-16 (DBQ)",
    "kind": "Truncated MPN",
    "src": "TI SLLSEY7G addendum (Feb 2026)",
    "trap": "Dual-channel IEC 61131-2 isolated 24-60 V PLC input receiver (NIPDAU); matte-Sn ISO1212SDBQR marks 1212S and single-ch SOIC-8 ISO1211DR marks 1211.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso1212dbqr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso1212.pdf"
  },
  {
    "mark": "26600",
    "mpn": "TPS26600PWPR",
    "mfr": "Texas Instruments",
    "pkg": "HTSSOP-16 (PWP)",
    "kind": "Truncated MPN",
    "src": "TI SLVSDG2G addendum (Nov 2025)",
    "trap": "60 V / 2 A auto-retry eFuse (-60 V reverse protection); TPS26602PWPR (fixed 38 V clamp) marks 26602 in the identical HTSSOP-16 body.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps26600pwpr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps2660.pdf"
  },
  {
    "mark": "TPS 65217C",
    "mpn": "TPS65217CRSLR",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-48 (RSL, 6x6 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLVSB64I addendum (Nov 2025)",
    "trap": "Sitara AM335x PMIC booting DCDC1 at 1.5 V (DDR3); TPS 65217D boots at 1.35 V (DDR3L), 65217B at 1.8 V and 65217A for ZCE — never swap suffixes!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps65217crslr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps65217.pdf"
  },
  {
    "mark": "TPS 65217D",
    "mpn": "TPS65217DRSLR",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-48 (RSL, 6x6 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLVSB64I addendum (Nov 2025)",
    "trap": "AM335x-ZCZ DDR3L PMIC booting DCDC1 at 1.35 V; incompatible with 1.5 V DDR3 boards requiring TPS 65217C (TPS65217CRSLR).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps65217crslr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps65217.pdf"
  },
  {
    "mark": "DAC7760",
    "mpn": "DAC7760IPWPR",
    "mfr": "Texas Instruments",
    "pkg": "HTSSOP-24 (PWP)",
    "kind": "Truncated MPN",
    "src": "TI SBAS528D addendum (Nov 2025)",
    "trap": "12-bit 4-20 mA / +/-10 V PLC DAC (MSL 3); pin-compatible 16-bit DAC8760IPWPR marks DAC8760, and thermal pad ties to AVSS.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/dac7760ipwpr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/dac7760.pdf"
  },
  {
    "mark": "ADS1256IDB",
    "mpn": "ADS1256IDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-28 (DB)",
    "kind": "Truncated MPN",
    "src": "TI SBAS288K addendum (Nov 2025)",
    "trap": "24-bit 30 kSPS 8-ch ADC in 28-pin SSOP (MSL 2); 20-pin 2-ch sibling ADS1255IDBR marks ADS1255IDB.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ads1256idbr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ads1256.pdf"
  },
  {
    "mark": "TL16C550CIFN",
    "mpn": "TL16C550CIFNR",
    "mfr": "Texas Instruments",
    "pkg": "PLCC-44 (FN)",
    "kind": "Truncated MPN",
    "src": "TI SLLS177I addendum (Nov 2025)",
    "trap": "Industrial -40..85 C 16-byte FIFO UART in PLCC-44 (MSL 3); commercial 0..70 C marks TL16C550CFN and 48-LQFP industrial marks TA550CI.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tl16c550cifnr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tl16c550c.pdf"
  },
  {
    "mark": "NV7344-3",
    "mpn": "NCV7344MW3R2G",
    "mfr": "onsemi",
    "pkg": "DFNW8 (Case 507AB)",
    "kind": "Truncated MPN",
    "src": "onsemi NCV7344/D Rev. 4",
    "trap": "Pin 5 = VIO (3-5 V MCU) with long wake filter; NV7344-0 leaves Pin 5 NC, and A-prefix NV7344A3 selects short wake-up filter time.",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ncv7344mw3r2g/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ncv7344-d.pdf"
  },
  {
    "mark": "8402A",
    "mpn": "NCV8402AMNWT1G",
    "mfr": "onsemi",
    "pkg": "DFN6 WF (Case 506DK)",
    "kind": "Truncated MPN",
    "src": "onsemi NCV8402/D Rev. 28 (Dec 2023)",
    "trap": "AEC-Q101 42 V self-protected SmartFET (A-version, 4.3 A ILIM @ 5 V); non-A SOT-223 NCV8402STT1G marks V8402.",
    "pageUrl": "https://www.partvane.com/parts/onsemi/ncv8402amnwt1g/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/ncv8402-d.pdf"
  },
  {
    "mark": "Y2543",
    "mpn": "TLC2543IDB / TLC2543IDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-20 (DB)",
    "kind": "Cryptic SMD",
    "src": "TI SLAS079F POA (22-Sep-2026)",
    "trap": "Y2543 denotes industrial -40..+85 C TLC2543I in SSOP-20, whereas P2543 denotes commercial 0..+70 C TLC2543C; PLCC-20 TLC2543IFN (mark TLC2543I) is Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc2543ifn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc2543.pdf"
  },
  {
    "mark": "P2543",
    "mpn": "TLC2543CDB / TLC2543CDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-20 (DB)",
    "kind": "Cryptic SMD",
    "src": "TI SLAS079F POA (22-Sep-2026)",
    "trap": "Commercial 0..+70 C SSOP-20 marking; industrial -40..+85 C SSOP-20 marks Y2543.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc2543ifn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc2543.pdf"
  },
  {
    "mark": "TLC2543I",
    "mpn": "TLC2543IFN (Obsolete PLCC-20) / TLC2543IDWR (SOIC-20)",
    "mfr": "Texas Instruments",
    "pkg": "PLCC-20 (FN) / SOIC-20 (DW)",
    "kind": "Shared Package Mark",
    "src": "TI SLAS079F POA (22-Sep-2026)",
    "trap": "Shared top mark across Obsolete 20-lead J-lead PLCC (TLC2543IFN) and Active 20-pin gull-wing SOIC (TLC2543IDW/IDWR).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc2543ifn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc2543.pdf"
  },
  {
    "mark": "TLK110",
    "mpn": "TLK110PT / TLK110PTR",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-48 (PT, 7x7 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLLS901D POA (10-Nov-2025)",
    "trap": "NRND industrial EtherCAT/PROFINET 10/100 PHY; both 250/tray TLK110PT and 1000/reel TLK110PTR share top mark TLK110 (MSL 1).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlk110pt/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlk110.pdf"
  },
  {
    "mark": "DS90CR286MTD",
    "mpn": "DS90CR286MTD/NOPB / DS90CR286MTDX/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-56 (DGG)",
    "kind": "Multi-line MPN",
    "src": "TI SNLS130C POA (11-Nov-2025)",
    "trap": "NRND 28-bit 66 MHz CameraLink LVDS receiver (line 2 >B, MSL 2); companion transmitter marks DS90CR285MTD.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ds90cr286mtd-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90cr285.pdf"
  },
  {
    "mark": "ISO7240C",
    "mpn": "ISO7240CDW (Obsolete) / ISO7240CDWR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLLS868W POA (6-Feb-2026)",
    "trap": "25 Mbps TTL-threshold quad isolator (default HIGH, Pin 7 NC, Pin 10 EN); ISO7240CF marks ISO7240CF (Pin 7 DISABLE, Pin 10 CTRL) and 150 Mbps CMOS marks ISO7240M.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso7240cdw/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso7240c.pdf"
  },
  {
    "mark": "ISO7240CF",
    "mpn": "ISO7240CFDW (Obsolete) / ISO7240CFDWR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLLS868W POA (6-Feb-2026)",
    "trap": "Selectable fail-safe variant: Pin 7 is DISABLE and Pin 10 is CTRL (unlike non-F ISO7240C where Pin 7 is NC and Pin 10 is EN).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso7240cdw/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso7240c.pdf"
  },
  {
    "mark": "DAC7724N",
    "mpn": "DAC7724NB / DAC7724N (Obsolete PLCC-28)",
    "mfr": "Texas Instruments",
    "pkg": "PLCC-28 (FN)",
    "kind": "Multi-line MPN",
    "src": "TI PDS-1517B POA (11-Nov-2025)",
    "trap": "Obsolete PLCC-28 quad 12-bit DAC (second line 'B' indicates +/-1 LSB DAC7724NB vs +/-2 LSB DAC7724N); DAC7725N resets to 000H instead of mid-scale 800H.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/dac7724nb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/dac7724.pdf"
  },
  {
    "mark": "ADS1211U",
    "mpn": "ADS1211U / ADS1211U/1K",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-24 WB (DW)",
    "kind": "Exact MPN",
    "src": "TI SBAS034B POA (11-Nov-2025)",
    "trap": "24-bit 4-ch delta-sigma ADC in SOIC-24 (MSL 2); legacy 24-PDIP ADS1211P and 28-SSOP ADS1211E are discontinued from TI POA.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ads1211u/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ads1211.pdf"
  },
  {
    "mark": "XTR110KU",
    "mpn": "XTR110KU (Obsolete tube) / XTR110KU/1K",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Exact MPN",
    "src": "TI SBOS141C POA (21-Nov-2026)",
    "trap": "Shared top mark between Obsolete tube XTR110KU and Active 1000/reel XTR110KU/1K (MSL Level 3, 168-hour floor life).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/xtr110ku/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/xtr110.pdf"
  },
  {
    "mark": "XTR105UA",
    "mpn": "XTR105UA (Obsolete tube) / XTR105UA/2K5",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-14 (D)",
    "kind": "Multi-line MPN",
    "src": "TI SBOS061D POA (19-Jul-2026)",
    "trap": "Marks as XTR105U with grade 'A' on second line or XTR105UA (MSL 3 on /2K5 reel); un-suffixed tighter-grade XTR105U omits 'A' and is Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/xtr105ua/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/xtr105.pdf"
  },
  {
    "mark": "UC2846DW",
    "mpn": "UC2846DWTR / UC2846DW (NRND)",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLUS352C POA (18-Sep-2026)",
    "trap": "NRND industrial -40..+85 C PWM controller (MSL 2); UC3846DW marks commercial 0..+70 C only, and Obsolete UC3847DW has inverted ACTIVE-LOW outputs.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/uc2846dwtr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/uc3846.pdf"
  },
  {
    "mark": "TPIC6B595",
    "mpn": "TPIC6B595DWR (Active) / TPIC6B595DW (Obsolete)",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-20 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLIS032D POA (30-Mar-2026)",
    "trap": "50 V 150 mA DMOS 8-bit shift register in SOIC-20 (MSL 1); through-hole PDIP-20 marks TPIC6B595N (NRND).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tpic6b595n/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tpic6b595.pdf"
  },
  {
    "mark": "MCP2551E",
    "mpn": "MCP2551-E/SN / MCP2551T-E/SN (NRND)",
    "mfr": "Microchip Technology",
    "pkg": "SOIC-8 (SN, 150 mil)",
    "kind": "Multi-line MPN",
    "src": "Microchip DS20001667G p.15",
    "trap": "SOIC-8 splits across two lines: 'MCP2551E / SN^^^YYWW' (-40..+125 C) vs 'MCP2551I / SN^^^YYWW' (-40..+85 C); entire family is NRND.",
    "pageUrl": "https://www.partvane.com/parts/microchip/mcp2551-i-sn/",
    "datasheetUrl": "https://ww1.microchip.com/downloads/en/DeviceDoc/20001667G.pdf"
  },
  {
    "mark": "1GI",
    "mpn": "TPS61023DRLR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-5X3-6 (DRL, 1.6x1.2 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLVSF14B POA",
    "trap": "3-char cryptic code 1GI identifies 3.7 A boost converter TPS61023DRLR (4000/reel, MSL 1; needs >=1.8 V startup before 0.5 V hold-up).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps61023drlr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps61023.pdf"
  },
  {
    "mark": "YF08E",
    "mpn": "TXS0108EPWR / TXS0108ERGYR",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-20 (PW) & VQFN-20 (RGY)",
    "kind": "Shared Marking",
    "src": "TI SCES642L POA (19-Nov-2026)",
    "trap": "Shared cryptic mark: both TSSOP-20 TXS0108EPWR (MSL 1) and VQFN-20 TXS0108ERGYR (MSL 2, 1-yr floor life) print YF08E!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/txs0108epwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/txs0108e.pdf"
  },
  {
    "mark": "XS0108",
    "mpn": "TXS0108EDGSR",
    "mfr": "Texas Instruments",
    "pkg": "VSSOP-20 (DGS)",
    "kind": "Truncated MPN",
    "src": "TI SCES642L POA (19-Nov-2026)",
    "trap": "-40..125 C extended-temp VSSOP-20 variant (5000/reel, MSL 1); TSSOP-20 PW and VQFN-20 RGY mark YF08E.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/txs0108epwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/txs0108e.pdf"
  },
  {
    "mark": "2APW",
    "mpn": "TXS0108ENMER",
    "mfr": "Texas Instruments",
    "pkg": "NFBGA-20 (NME)",
    "kind": "Cryptic SMD",
    "src": "TI SCES642L POA (19-Nov-2026)",
    "trap": "Cryptic 4-char code 2APW identifies 20-ball NFBGA TXS0108ENMER (MSL 2, 2500/reel, -40..85 C).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/txs0108epwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/txs0108e.pdf"
  },
  {
    "mark": "N5532",
    "mpn": "NE5532DR / NE5532PSR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D 3.91mm) & SO-8 (PS 5.30mm)",
    "kind": "Shared Marking",
    "src": "TI SLOS075K POA (18-Jun-2026)",
    "trap": "Shared mark across TWO incompatible body widths: 3.91 mm narrow SOIC-8 NE5532DR and 5.30 mm wide EIAJ SO-8 NE5532PSR both mark N5532 (tube NE5532D is Obsolete; 0..70 C only!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ne5532dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ne5532.pdf"
  },
  {
    "mark": "N5532A",
    "mpn": "NE5532ADR / NE5532APSR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D 3.91mm) & SO-8 (PS 5.30mm)",
    "kind": "Shared Marking",
    "src": "TI SLOS075K POA (18-Jun-2026)",
    "trap": "Guaranteed max-noise A-grade dual op-amp; shared across narrow 3.91 mm SOIC-8 (ADR) and wide 5.30 mm SO-8 (APSR), 0..70 C.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ne5532dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ne5532.pdf"
  },
  {
    "mark": "SA5532",
    "mpn": "SA5532DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 3.91 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLOS075K POA (18-Jun-2026)",
    "trap": "Industrial -40..85 C counterpart to commercial 0..70 C NE5532DR (marked N5532) in narrow SOIC-8.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ne5532dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ne5532.pdf"
  },
  {
    "mark": "ADS 7843E",
    "mpn": "ADS7843E / ADS7843E/2K5",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-16 (DBQ, 150 mil)",
    "kind": "Two-Line Marking",
    "src": "TI SBAS090B POA (14-Feb-2026)",
    "trap": "Two-line mark ADS / 7843E; ALL ADS7843E codes are Last Time Buy and MSL Level-2-260C-1 YEAR.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ads7843e/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ads7843.pdf"
  },
  {
    "mark": "DAC714P",
    "mpn": "DAC714P",
    "mfr": "Texas Instruments",
    "pkg": "PDIP-16 (N, 0.3 in)",
    "kind": "Full MPN",
    "src": "TI SBAS032A POA (11-Nov-2025)",
    "trap": "NRND 16-bit +/-10 V serial DAC in through-hole PDIP-16; Active SOIC-16 marks DAC714U (MSL 3).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/dac714p/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/dac714.pdf"
  },
  {
    "mark": "OPA627AM",
    "mpn": "OPA627AM",
    "mfr": "Texas Instruments",
    "pkg": "TO-99 Metal Can (LMC)",
    "kind": "Full MPN",
    "src": "TI SBOS165C POA (29-Jan-2026)",
    "trap": "Last-Time-Buy TO-99 metal can; SOIC-8 Active OPA627AU marks OPA / 627AU (MSL 3) vs OPA / 627BU (MSL 2).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa627am/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa627.pdf"
  },
  {
    "mark": "DS90CR287 SLC",
    "mpn": "DS90CR287SLC/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "NFBGA-64 (NZC)",
    "kind": "Two-Line Marking",
    "src": "TI SNLS056G POA (1-Nov-2025)",
    "trap": "Three-line mark DS90CR287 / SLC / >B on NRND NFBGA-64 (MSL Level-4 72-hour floor life! vs MSL 2 on TSSOP-56 MTD).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ds90cr287slc-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90cr287.pdf"
  },
  {
    "mark": "SA31C",
    "mpn": "AM26LS31CDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-16 (DB)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS114N POA (18-Sep-2026)",
    "trap": "SSOP-16 commercial (0..70 C) RS-422 line driver; SOIC-16 marks AM26LS31C and SOP-16 marks 26LS31 (-40..85 C).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/am26ls31cd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/am26ls31.pdf"
  },
  {
    "mark": "26LS31",
    "mpn": "AM26LS31CNSR / AM26LS31INSR",
    "mfr": "Texas Instruments",
    "pkg": "SOP-16 (NS, 5.30 mm)",
    "kind": "Shared Marking",
    "src": "TI SLLS114N POA (18-Sep-2026)",
    "trap": "Wide 5.30 mm SOP-16 (NS) quad RS-422 driver; verify reel label for -40..85 C rating vs narrow 3.91 mm SOIC-16 (AM26LS31C).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/am26ls31cd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/am26ls31.pdf"
  },
  {
    "mark": "7LB184",
    "mpn": "SN75LBC184D",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS236J POA (6-Feb-2026)",
    "trap": "OBSOLETE commercial 0..70 C SOIC-8 400 W surge RS-485 transceiver; industrial -40..85 C SN65LBC184DR marks 6LB184 / SLB18U.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn75lbc184d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65lbc184.pdf"
  },
  {
    "mark": "6LB184",
    "mpn": "SN65LBC184DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS236J POA (6-Feb-2026)",
    "trap": "Industrial -40..85 C SN65LBC184DR (also marked SLB18U); drop-in wide-temp replacement for obsolete 7LB184 (SN75LBC184D).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn75lbc184d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65lbc184.pdf"
  },
  {
    "mark": "65176B",
    "mpn": "SN65176BD / SN65176BDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLLS101I POA (6-Nov-2025)",
    "trap": "Industrial -40..105 C RS-485 transceiver; tube SN65176BD is OBSOLETE while reel SN65176BDR is Active (commercial 75176B is 0..70 C).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65176bd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn75176b.pdf"
  },
  {
    "mark": "A176B",
    "mpn": "SN75176BPSR",
    "mfr": "Texas Instruments",
    "pkg": "SO-8 (PS, 5.30 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS101I POA (6-Nov-2025)",
    "trap": "Cryptic mark A176B is 0..70 C wide 5.30 mm SO-8 SN75176BPSR — will NOT fit narrow 3.91 mm SOIC-8 pads or -40..105 C spec.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65176bd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn75176b.pdf"
  },
  {
    "mark": "T494",
    "mpn": "TL494CPW / TL494CPWR",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-16 (PW)",
    "kind": "Cryptic SMD",
    "src": "TI SLVS074J POA (24-Mar-2026)",
    "trap": "Commercial 0..70 C TSSOP-16 TL494 (5% VREF, no UVLO); tube CPW is OBSOLETE, reel CPWR Active. Do not confuse with T594 (TL594).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tl494in/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tl494.pdf"
  },
  {
    "mark": "T594",
    "mpn": "TL594CPW / TL594CPWR",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-16 (PW)",
    "kind": "Cryptic SMD",
    "src": "TI SLVS052J POA (7-Oct-2025)",
    "trap": "Commercial 0..70 C TSSOP-16 TL594 (1% VREF + 6 V UVLO); tube CPW is OBSOLETE, reel CPWR Active. Distinct from T494.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tl594id/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tl594.pdf"
  },
  {
    "mark": "1462V",
    "mpn": "TCAN1462VDRQ1 / TCAN1462VDRBRQ1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D) & VSON-8 (DRB)",
    "kind": "Shared Marking",
    "src": "TI SLLSFF2B POA (8-Nov-2025)",
    "trap": "AEC-Q100 8 Mbps CAN SIC FD with 1.7-5.5 V VIO on Pin 5 (non-VIO marks 1462 with Pin 5 = NC); SOIC-8 is MSL 1 vs VSON-8 MSL 2.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tcan1462vdrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tcan1462-q1.pdf"
  },
  {
    "mark": "LM5177",
    "mpn": "LM5177DCPR",
    "mfr": "Texas Instruments",
    "pkg": "HTSSOP-38 (DCP)",
    "kind": "Full MPN",
    "src": "TI SNVSBU4F POA (7-Nov-2025)",
    "trap": "60 V (85 V max) bidirectional 4-switch buck-boost controller; HTSSOP-38 DCP is MSL Level-3 (168-hour floor life).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5177dcpr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5177.pdf"
  },
  {
    "mark": "UB913SQ",
    "mpn": "DS90UB913QSQ/NOPB / DS90UB913QSQE/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "WQFN-32 (RTV, 5x5 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNLS420D POA (10-Nov-2025)",
    "trap": "10-100 MHz STP FPD-Link III serializer (AEC-Q100 Grade 2, MSL 3); UB913AQ (DS90UB913A-Q1) requires >=25 MHz PCLK and fails below 25 MHz!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ds90ub913qsq-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90ub913q-q1.pdf"
  },
  {
    "mark": "UB914QSQ",
    "mpn": "DS90UB914QSQ/NOPB / DS90UB914QSQE/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "WQFN-48 (RHS, 7x7 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNLS420D POA (10-Nov-2025)",
    "trap": "10-100 MHz 2:1 mux FPD-Link III deserializer (MSL 3); UB914AQ (DS90UB914A-Q1) starts at 25 MHz min PCLK.",
    "pageUrl": "https://www.partvane.com/blog/ds90ub913q-vs-ds90ub913a-ds90ub914q-fpd-link-iii-guide/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90ub914q-q1.pdf"
  },
  {
    "mark": "UB913AQ",
    "mpn": "DS90UB913ATRTVRQ1 / DS90UB913ATRTVJQ1",
    "mfr": "Texas Instruments",
    "pkg": "WQFN-32 (RTV, 5x5 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNLS443G POA (9-Nov-2025)",
    "trap": "25-100 MHz Coax/PoC + STP FPD-Link III serializer (MSL 3); NOT drop-in for UB913SQ on 10-24 MHz low-PCLK imagers!",
    "pageUrl": "https://www.partvane.com/blog/ds90ub913q-vs-ds90ub913a-ds90ub914q-fpd-link-iii-guide/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90ub913a-q1.pdf"
  },
  {
    "mark": "UB914AQ",
    "mpn": "DS90UB914ATRHSRQ1 / DS90UB914ATRHSJQ1",
    "mfr": "Texas Instruments",
    "pkg": "WQFN-48 (RHS, 7x7 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNLS499D POA (10-Nov-2025)",
    "trap": "25-100 MHz Coax/PoC + STP FPD-Link III deserializer (MSL 3); cannot lock below 25 MHz where UB914QSQ operates.",
    "pageUrl": "https://www.partvane.com/blog/ds90ub913q-vs-ds90ub913a-ds90ub914q-fpd-link-iii-guide/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90ub914a-q1.pdf"
  },
  {
    "mark": "C15",
    "mpn": "LMV7219M7/NOPB / LMV7219M7X/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "SC-70-5 (DCK, 2.0x1.25 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNOS458I POA (7-Aug-2026)",
    "trap": "3-char cryptic mark C15 = 7 ns comparator LMV7219 in SC-70-5 (MSL 1); SOT-23-5 sibling LMV7219M5/NOPB marks C14A!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmv7219m7-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmv7219.pdf"
  },
  {
    "mark": "C14A",
    "mpn": "LMV7219M5/NOPB / LMV7219M5X/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-5 (DBV, 2.88x1.60 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNOS458I POA (7-Aug-2026)",
    "trap": "SOT-23-5 version of LMV7219 (0.95 mm pitch); will NOT fit smaller 2.0x1.25 mm SC-70-5 (C15) PCB pads.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lmv7219m7-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lmv7219.pdf"
  },
  {
    "mark": "I7220B",
    "mpn": "ISO7220BDR (Active) / ISO7220BD (Obsolete)",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLLS755U POA (29-Oct-2026)",
    "trap": "5 Mbps TTL noise-filtered same-direction dual isolator; I7221B reverses Channel A, and I7220M (150 Mbps CMOS) removes the input noise filter!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso7220bd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso7220c.pdf"
  },
  {
    "mark": "I7220C",
    "mpn": "ISO7220CDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLLS755U POA (29-Oct-2026)",
    "trap": "25 Mbps TTL noise-filtered dual same-direction isolator (supports 2.8 V, 3.3 V & 5 V rails; MSL 1).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso7220bd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso7220c.pdf"
  },
  {
    "mark": "I7220M",
    "mpn": "ISO7220MDR (Active) / ISO7220MD (Obsolete)",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLLS755U POA (29-Oct-2026)",
    "trap": "150 Mbps CMOS VCC/2 threshold variant WITHOUT input noise filter — passes narrow noise spikes rejected by TTL I7220A/B/C!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso7220bd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso7220c.pdf"
  },
  {
    "mark": "LB176Q",
    "mpn": "SN65LBC176QDR (Active) / SN65LBC176QD (Obsolete)",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS067I POA (18-Sep-2026)",
    "trap": "Q-Temp -40 to +125 C RS-485 transceiver (QDRG4 may mark J176Q1 or LB176Q); non-Q 6LB176 is -40..85 C and Obsolete 7LB176 is 0..70 C.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65lbc176qd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65lbc176.pdf"
  },
  {
    "mark": "6LB176",
    "mpn": "SN65LBC176DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS067I POA (18-Sep-2026)",
    "trap": "Industrial -40 to +85 C SN65LBC176DR; cannot substitute for +125 C Q-Temp LB176Q (SN65LBC176QDR).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65lbc176qd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65lbc176.pdf"
  },
  {
    "mark": "LB180",
    "mpn": "SN75LBC180RSAT (Obsolete)",
    "mfr": "Texas Instruments",
    "pkg": "QFN-16 (RSA, 4x4 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS174I POA (26-Mar-2026)",
    "trap": "Obsolete commercial 0..70 C full-duplex RS-485 in QFN-16; Active -40..85 C QFN-16 SN65LBC180RSAR swaps first two letters to BL180!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn75lbc180rsat/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65lbc180.pdf"
  },
  {
    "mark": "BL180",
    "mpn": "SN65LBC180RSAR",
    "mfr": "Texas Instruments",
    "pkg": "QFN-16 (RSA, 4x4 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS174I POA (26-Mar-2026)",
    "trap": "Active -40 to +85 C QFN-16 full-duplex RS-485 (MSL 2); drop-in wide-temp upgrade for Obsolete 0..70 C LB180 (SN75LBC180RSAT).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn75lbc180rsat/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65lbc180.pdf"
  },
  {
    "mark": "26LS32AC",
    "mpn": "AM26LS32ACDR (Active) / AM26LS32ACD (Obsolete)",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 Narrow (D, 3.91 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLLS115G POA (18-Sep-2026)",
    "trap": "0..70 C narrow SOIC-16 quad RS-422 receiver; -40..85 C industrial marks 26LS32AI, wide 5.30 mm SOP-16 marks 26LS32A, TSSOP-16 marks SA32A.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/am26ls32acd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/am26ls32a.pdf"
  },
  {
    "mark": "SA32A",
    "mpn": "AM26LS32ACPWR (Active) / AM26LS32ACPW (Obsolete)",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-16 (PW, 5.0x4.4 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS115G POA (18-Sep-2026)",
    "trap": "0.65 mm pitch TSSOP-16 commercial (0..70 C) quad RS-422 receiver (MSL 1); tube ACPW is Obsolete while 2000/reel ACPWR is Active.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/am26ls32acd/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/am26ls32a.pdf"
  },
  {
    "mark": "F28035PNQ",
    "mpn": "TMS320F28035PNQ / TMS320F28035PNQR",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-80 (PN, 12x12 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS584Q POA (7-Nov-2025)",
    "trap": "AEC-Q100 -40..125 C C2000 Piccolo MCU (MSL 3); F28035PNS is non-automotive -40..125 C and F28035PNT is -40..105 C ('PNTQ' is a buyer typo).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320f28035pnq/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320f28035.pdf"
  },
  {
    "mark": "XTR 116U",
    "mpn": "XTR116U / XTR116U/2K5 / XTR116UA/2K5",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 4.90x3.90 mm)",
    "kind": "Two-line SMD",
    "src": "TI SBOS124C POA (30-Aug-2026)",
    "trap": "Line 1 prints 'XTR' on BOTH XTR115 (2.5 V VREF) and XTR116 (4.096 V VREF); UA grade adds line-3 'A'. Tube XTR116U/UA are Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/xtr115u/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/xtr116.pdf"
  },
  {
    "mark": "INA 122U",
    "mpn": "INA122U / INA122U/2K5 / INA122UA/2K5",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 4.90x6.00 mm)",
    "kind": "Two-line SMD",
    "src": "TI SBOS069B POA (19-Nov-2026)",
    "trap": "Two-line mark INA / 122U (line 3 'A' on UA +/-500 uV grade). Tube INA122U/UA are Obsolete; 2500/reel U/2K5 is MSL 3. Gain G = 5 + 200k/RG.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ina122u/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ina122.pdf"
  },
  {
    "mark": "TLC1543I",
    "mpn": "TLC1543IFN / TLC1543IDW / TLC1543IDWR",
    "mfr": "Texas Instruments",
    "pkg": "PLCC-20 (FN) / SOIC-20 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLAS052G POA (18-Sep-2026)",
    "trap": "PLCC-20 TLC1543IFN is Obsolete while wide SOIC-20 DW/DWR remain Active — both share mark TLC1543I. 10-bit ADC (not 12-bit TLC2543).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc1543ifn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc1543.pdf"
  },
  {
    "mark": "P1543",
    "mpn": "TLC1543CDB / TLC1543CDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-20 (DB, 5.30 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLAS052G POA (18-Sep-2026)",
    "trap": "Cryptic SSOP-20 mark for TLC1543C 10-bit 11-ch ADC (MSL 1); note industrial TLC1543IDB marks Y1543 and Q-temp marks 1543Q.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc1543ifn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc1543.pdf"
  },
  {
    "mark": "Y1543",
    "mpn": "TLC1543IDB / TLC1543IDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-20 (DB, 5.30 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLAS052G POA (18-Sep-2026)",
    "trap": "Wide-temp industrial SSOP-20 code for TLC1543IDB/IDBR (-40..125 C in POA, MSL 1); commercial C-grade marks P1543.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc1543ifn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc1543.pdf"
  },
  {
    "mark": "1543Q",
    "mpn": "TLC1543QDB / TLC1543QDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-20 (DB, 5.30 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLAS052G POA (18-Sep-2026)",
    "trap": "Extended -40..+125 C SSOP-20 mark for TLC1543QDB/QDBR (MSL 1); 20-SOIC TLC1543QDW marks TLC1543Q.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc1543ifn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc1543.pdf"
  },
  {
    "mark": "TLC0820AC",
    "mpn": "TLC0820ACFN",
    "mfr": "Texas Instruments",
    "pkg": "PLCC-20 (FN)",
    "kind": "Truncated MPN",
    "src": "TI SLAS064A POA (18-Sep-2026)",
    "trap": "Obsolete PLCC-20 0..70 C 8-bit 1.18 us half-flash ADC; -40..85 C PLCC-20 TLC0820AIFN (also Obsolete) marks TLC0820AI.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc0820acfn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc0820a.pdf"
  },
  {
    "mark": "P0820A",
    "mpn": "TLC0820ACDB / TLC0820ACDBR",
    "mfr": "Texas Instruments",
    "pkg": "SSOP-20 (DB, 5.30 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLAS064A POA (18-Sep-2026)",
    "trap": "Cryptic SSOP-20 code for Active TLC0820ACDB/ACDBR (0..70 C, MSL 1); SOIC-20 DW marks TLC0820A.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc0820acfn/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc0820a.pdf"
  },
  {
    "mark": "DS90CR216MTD",
    "mpn": "DS90CR216MTD/NOPB / DS90CR216MTDX/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-48 (DGG)",
    "kind": "Two-line SMD",
    "src": "TI SNLS129D POA (11-Nov-2025)",
    "trap": "Full-family NRND 21-bit 66 MHz Channel Link LVDS RX (line 2 '>B', MSL 2); do not confuse with 56-pin 28-bit DS90CR286MTD.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ds90cr216mtd-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ds90cr216.pdf"
  },
  {
    "mark": "VP3082",
    "mpn": "SN65HVD3082ED / SN65HVD3082EDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 3.90 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLLS562O POA (31-Oct-2025)",
    "trap": "200 kbps low-power RS-485 transceiver (tube ED Obsolete, reel EDR Active, MSL 1); 1 Mbps HVD3085E marks VP3085 and 20 Mbps HVD3088E marks VP3088.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd3082ed/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd3082e.pdf"
  },
  {
    "mark": "NWN",
    "mpn": "SN65HVD3082EDGKR",
    "mfr": "Texas Instruments",
    "pkg": "VSSOP-8 (DGK, 3.0x3.0 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS562O POA (31-Oct-2025)",
    "trap": "Cryptic 3-letter VSSOP-8 code for 200 kbps -40..85 C SN65HVD3082EDGKR (MSL 1); NWK = 1 Mbps HVD3085E, NWH = 20 Mbps HVD3088E, NWM = 0..70 C 75HVD3082E.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd3082ed/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd3082e.pdf"
  },
  {
    "mark": "2813D-0",
    "mpn": "UCC2813D-0 / UCC2813DTR-0",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 3.91 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLUS161G POA (22-Nov-2026)",
    "trap": "Two-line mark 2813D-0 / D-0 (tube D-0..5 Obsolete, reel DTR Active, MSL 1); TSSOP-8 PW marks 28130..28135 (MSL 2). NOT plug-in for UC2843 (12 V VCC limit).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc2813d-0/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc2813-0.pdf"
  },
  {
    "mark": "S73B",
    "mpn": "LM5030MM/NOPB / LM5030MMX/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "VSSOP-10 (DGS, 3.0x3.0 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SNVS215D POA (4-Nov-2026)",
    "trap": "Cryptic 4-char VSSOP-10 code for 100 V push-pull PWM LM5030 (tube MM/NOPB Obsolete, reel MMX/NOPB Active, MSL 1); WSON-10 SD marks 5030SD.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5030mm-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5030.pdf"
  },
  {
    "mark": "M0G5187S",
    "mpn": "MSPM0G5187SPMR / MSPM0G5187SPTR",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-64 (PM) / LQFP-48 (PT)",
    "kind": "Truncated MPN",
    "src": "TI SLVSJB5B POA (15-Oct-2026)",
    "trap": "Shared LQFP marking on 64-pin PM and 48-pin PT MSPM0G5187 MCUs with TinyEngine NPU (MSL 2); QFN variants mark MSPM0 / G5187S and 20-VSSOP marks 5187S.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/mspm0g5187spmr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/mspm0g5187.pdf"
  },
  {
    "mark": "BQ25756",
    "mpn": "BQ25756RRVR",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-36 (RRV, 6.0x5.0 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLUSEN5A POA (18-Aug-2026)",
    "trap": "70 V bidirectional buck-boost battery charger (1-14S Li-Ion / 16S LiFePO4, MSL 1); verify NC Pins 15/16/31 remain floating on PCB.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/bq25756rrvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/bq25756.pdf"
  },
  {
    "mark": "A189A",
    "mpn": "SN75189APWR (MC1489AN cross)",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-14 (PW)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS095D POA (21-Nov-2026)",
    "trap": "Cryptic TSSOP-14 mark for A-grade quad RS-232 line receiver (VIT+ 1.9 V typ, MSL 1); PDIP-14 MC1489AN/MC1489N are Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/mc1489an/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn75189.pdf"
  },
  {
    "mark": "VP10",
    "mpn": "SN65HVD10D / SN65HVD10DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS505P POA (5-Aug-2026)",
    "trap": "3.3 V 32 Mbps half-duplex RS-485 transceiver (1/2 unit load, -40..85 C; tube D Obsolete, reel DR MSL 1 Active). Commercial 0..70 C SN75HVD10DR marks VN10 (Obsolete).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd10d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd10.pdf"
  },
  {
    "mark": "VP10Q",
    "mpn": "SN65HVD10QD / SN65HVD10QDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS505P POA (5-Aug-2026)",
    "trap": "Extended -40..+125 C industrial Q-grade of 3.3 V 32 Mbps SN65HVD10 (tube QD Obsolete, 2500/reel QDR Active MSL 1); plain VP10 is rated -40..+85 C.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd10d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd10.pdf"
  },
  {
    "mark": "VP11",
    "mpn": "SN65HVD11D / SN65HVD11DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS505P POA (5-Aug-2026)",
    "trap": "Slew-limited 10 Mbps, 1/8 unit-load (256 nodes) sibling of SN65HVD10 (VP10 = 32 Mbps); fails 32 Mbps encoder clocks if mixed with VP10!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd10d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd10.pdf"
  },
  {
    "mark": "VP12",
    "mpn": "SN65HVD12D / SN65HVD12DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Cryptic SMD",
    "src": "TI SLLS505P POA (5-Aug-2026)",
    "trap": "Low-EMI 1 Mbps slew-controlled, 1/8 unit-load (256 nodes) 3.3 V RS-485 transceiver (tube D Obsolete, reel DR Active MSL 1); do not use on 10/32 Mbps trunks.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn65hvd10d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn65hvd10.pdf"
  },
  {
    "mark": "IS721M",
    "mpn": "ISO721MD / ISO721MDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, narrow)",
    "kind": "Truncated MPN",
    "src": "TI SLLS629O POA (5-Mar-2026)",
    "trap": "150 Mbps VCC/2 CMOS-threshold single isolator WITHOUT input noise filter (tube MD Obsolete, reel MDR Active MSL 1); plain ISO721 has TTL threshold + 2 ns glitch filter.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso721d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso721.pdf"
  },
  {
    "mark": "IS722M",
    "mpn": "ISO722MD / ISO722MDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, narrow)",
    "kind": "Truncated MPN",
    "src": "TI SLLS629O POA (5-Mar-2026)",
    "trap": "150 Mbps single isolator with active-LOW EN on Pin 7 (tying Pin 7 high disables OUT!); ISO721/IS721M ties Pin 7 internally to GND2.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso721d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso721.pdf"
  },
  {
    "mark": "ISO7230C",
    "mpn": "ISO7230CDW / ISO7230CDWR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLLS867N POA (6-Feb-2026)",
    "trap": "3/0 unidirectional 25 Mbps TTL-threshold isolator w/ glitch filter (tube CDW Obsolete, reel CDWR Active MSL 2); ISO7231C is 2/1 bidirectional w/ Pin 7 = EN1!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/iso7230cdw/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/iso7230c.pdf"
  },
  {
    "mark": "3702I",
    "mpn": "TLC3702ID / TLC3702IDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLCS013E POA (10-Oct-2026)",
    "trap": "-40..+85 C dual push-pull CMOS comparator (tube ID Obsolete, reel IDR Active MSL 1); 3702C is commercial 0..+70 C and 3702M is -55..+125 C.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc3702id/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc3702.pdf"
  },
  {
    "mark": "P3702I",
    "mpn": "TLC3702IPW / TLC3702IPWR",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-8 (PW, 4.4 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SLCS013E POA (10-Oct-2026)",
    "trap": "-40..+85 C TSSOP-8 dual push-pull comparator (tube IPW Obsolete, 2000/reel IPWR Active MSL 1); plain P3702 without 'I' is 0..+70 C!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc3702id/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc3702.pdf"
  },
  {
    "mark": "P3702",
    "mpn": "TLC3702CPWR / TLC3702CPSR",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-8 (PW) / Wide SO-8 (PS)",
    "kind": "Shared Marking",
    "src": "TI SLCS013E POA (10-Oct-2026)",
    "trap": "Shared-marking trap: 0..+70 C 4.4 mm TSSOP-8 (0.65 mm pitch CPWR) and 5.3 mm wide SO-8 (1.27 mm pitch CPSR) print the EXACT same P3702 stamp!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tlc3702id/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tlc3702.pdf"
  },
  {
    "mark": "RO2D",
    "mpn": "REG102NA-2.5/250 / REG102NA-2.5/3K",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-5 (DBV / N)",
    "kind": "Cryptic SMD",
    "src": "TI SBVS024F POA (15-Jul-2026)",
    "trap": "Obsolete fixed 2.5 V 250 mA cap-free DMOS LDO in SOT-23-5 (Pin 2=GND, Pin 3=EN). RO2C = 3.3 V, RO2B = 5.0 V, RO2K = 3.0 V, RO2A = Adjustable.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/reg102ga-2-5/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/reg102.pdf"
  },
  {
    "mark": "RO2A",
    "mpn": "REG102NA-A/3K / REG102NA-A/250",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-5 (DBV / N)",
    "kind": "Cryptic SMD",
    "src": "TI SBVS024F POA (15-Jul-2026)",
    "trap": "Adjustable 2.5-5.5 V SOT-23-5 DMOS LDO (/250 NRND, /3K Active MSL 1); Pin 4 is 1.26 V Adjust (NOT NR cap like fixed RO2D/RO2C/RO2B!).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/reg102ga-2-5/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/reg102.pdf"
  },
  {
    "mark": "R102G25",
    "mpn": "REG102GA-2.5",
    "mfr": "Texas Instruments",
    "pkg": "SOT-223-5 (DCQ / G)",
    "kind": "Truncated MPN",
    "src": "TI SBVS024F POA (15-Jul-2026)",
    "trap": "Obsolete fixed 2.5 V SOT-223-5 DMOS LDO (Pin 2=EN, Pin 3/Tab=GND); R102G33 = 3.3 V, R102G50 = 5.0 V, and R102GA = Adjustable (NRND on /2K5).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/reg102ga-2-5/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/reg102.pdf"
  },
  {
    "mark": "INA / 105U",
    "mpn": "INA105KU / INA105KU/2K5",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Two-line SMD",
    "src": "TI SBOS145B POA (15-Jul-2026)",
    "trap": "Two-line SOIC-8 mark for precision G=1 25 kOhm diff amp (tube KU Obsolete; 2500/reel KU/2K5 Active at strict MSL Level-3 168 h floor life).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ina105ku/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ina105.pdf"
  },
  {
    "mark": "2808-1",
    "mpn": "UCC2808D-1 / UCC2808DTR-1",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Truncated MPN",
    "src": "TI SLUS168F POA (7-Nov-2025)",
    "trap": "-40..+85 C push-pull BiCMOS PWM w/ 12.5 V start / 8.3 V min UVLO (tube D-1 Obsolete, reel DTR-1 Active MSL 1); 2808-2 is 4.3 V UVLO & 3808-1 is 0..70 C!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc2808d-1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc2808-1.pdf"
  },
  {
    "mark": "3151V",
    "mpn": "MC33151VDR2G",
    "mfr": "onsemi",
    "pkg": "SOIC-8 (Case 751)",
    "kind": "Cryptic SMD",
    "src": "onsemi MC34151/D Rev. 10 (Jul 2025)",
    "trap": "-40..+125 C dual 1.5 A INVERTING MOSFET gate driver (33151 = -40..85 C, 34151 = 0..70 C); NEVER mix with non-inverting 3152V / 34152!",
    "pageUrl": "https://www.partvane.com/parts/onsemi/mc34151pg/",
    "datasheetUrl": "https://www.onsemi.com/pdf/datasheet/mc34151-d.pdf"
  },
  {
    "mark": "LM3914V",
    "mpn": "LM3914VX/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "PLCC-20 (FN)",
    "kind": "Truncated MPN",
    "src": "TI SNVS761B POA (23-Dec-2025)",
    "trap": "Obsolete PLCC-20 linear 10-LED display driver; do not confuse with retired PDIP-18 LM3914N-1 or log-scale LM3915.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm3914vx-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm3914.pdf"
  },
  {
    "mark": "MC1488N",
    "mpn": "MC1488N",
    "mfr": "Texas Instruments",
    "pkg": "PDIP-14 (N)",
    "kind": "Truncated MPN",
    "src": "TI SLLS094C POA (20-Nov-2026)",
    "trap": "Obsolete PDIP-14 quad RS-232 line driver (+/-15 V rails); Active pin-for-pin drop-in is SN75188N.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/mc1488n/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/mc1488.pdf"
  },
  {
    "mark": "SN75188",
    "mpn": "SN75188DR / SN75188NSR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-14 (D) / SOP-14 (NS)",
    "kind": "Shared Marking",
    "src": "TI SLLS094C POA (20-Nov-2026)",
    "trap": "Shared mark between narrow 3.91 mm SOIC-14 (D/DR) and wide 5.30 mm SOP-14 (NSR); tube SN75188D is Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/mc1488n/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/mc1488.pdf"
  },
  {
    "mark": "TL16CP554AIPM",
    "mpn": "TL16CP554AIPM",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-64 (PM)",
    "kind": "Truncated MPN",
    "src": "TI SLLS509E POA (31-Oct-2025)",
    "trap": "Obsolete -40..85 C 64-pin LQFP quad UART (MSL 3); 68-pin PLCC FN and 80-pin LQFP PN do NOT fit PM pads.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tl16cp554aipm/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tl16c554a.pdf"
  },
  {
    "mark": "TL16C554A",
    "mpn": "TL16C554AFN / TL16C554APN",
    "mfr": "Texas Instruments",
    "pkg": "PLCC-68 (FN) / LQFP-80 (PN)",
    "kind": "Shared Marking",
    "src": "TI SLLS509E POA (31-Oct-2025)",
    "trap": "Commercial 0..70 C marking shared across 68-PLCC (FN) and 80-LQFP (PN); industrial -40..85 C marks TL16C554AI.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tl16cp554aipm/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tl16c554a.pdf"
  },
  {
    "mark": "SG2524",
    "mpn": "SG2524D / SG2524DR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 (D, 3.91 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLVS077F POA (22-May-2026)",
    "trap": "Industrial -25..85 C regulating PWM (4.8-5.2 V ref); tube SG2524D is NRND while reel SG2524DR (MSL 1) is Active.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sg2524d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sg3524.pdf"
  },
  {
    "mark": "SG3524",
    "mpn": "SG3524DR / SG3524NSR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 (D) / SOP-16 (NS)",
    "kind": "Shared Marking",
    "src": "TI SLVS077F POA (22-May-2026)",
    "trap": "Commercial 0..70 C mark shared by narrow 3.91 mm D and wide 5.30 mm NS; looser VREF (4.6-5.4 V) than SG2524.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sg2524d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sg3524.pdf"
  },
  {
    "mark": "OPA541AM",
    "mpn": "OPA541AM",
    "mfr": "Texas Instruments",
    "pkg": "TO-3 (LMF, 8-pin)",
    "kind": "Truncated MPN",
    "src": "TI SBOS153B POA (18-Sep-2026)",
    "trap": "NRND 8-pin hermetic TO-3 metal-can power op amp (+/-10 mV VOS, isolated case); TO-220 OPA541AP has tab at -VS.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa541am/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa541.pdf"
  },
  {
    "mark": "OPA541BM",
    "mpn": "OPA541BM",
    "mfr": "Texas Instruments",
    "pkg": "TO-3 (LMF, 8-pin)",
    "kind": "Truncated MPN",
    "src": "TI SBOS153B POA (18-Sep-2026)",
    "trap": "Precision +/-1 mV max VOS TO-3 grade (also NRND); OPA541SM is non-RoHS Ni finish marked OPA541 / OPA541SM.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa541am/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa541.pdf"
  },
  {
    "mark": "SN75172",
    "mpn": "SN75172DW / SN75172DWR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-20 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLLS038C POA (8-Nov-2025)",
    "trap": "20-pin wide SOIC RS-485 quad driver (tube DW Obsolete, 2000/reel DWR Active MSL 1); PDIP-16 SN75172N has only 16 pins.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn75172dw/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn75172.pdf"
  },
  {
    "mark": "SN75173",
    "mpn": "SN75173D / SN75173DR / SN75173NSR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 (D) / SOP-16 (NS)",
    "kind": "Shared Marking",
    "src": "TI SLLS144F POA (18-Nov-2026)",
    "trap": "Shared mark between narrow 6.0 mm SOIC-16 (DR Active, tube D Obsolete) and wide 7.8 mm SOP-16 (NSR); check body width!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn75173d/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn75173.pdf"
  },
  {
    "mark": "UC2907DW",
    "mpn": "UC2907DW / UC2907DWTR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLUS165C POA (22-May-2026)",
    "trap": "NRND -40..85 C load-share controller (MSL 2); UC3907DW is commercial 0..70 C Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/uc2907dw/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/uc3907.pdf"
  },
  {
    "mark": "7705AC",
    "mpn": "TL7705ACD / TL7705ACDR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 3.91 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLVS028K POA (2-Jul-2026)",
    "trap": "Commercial 0..70 C 4.55 V supervisor in 3.91 mm SOIC-8; 7705AI is -40..85 C, and T7705A is wide 5.30 mm SO-8.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tl7705acp/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tl7705a.pdf"
  },
  {
    "mark": "T7705A",
    "mpn": "TL7705ACPSR",
    "mfr": "Texas Instruments",
    "pkg": "SO-8 (PS, 5.30 mm wide)",
    "kind": "Cryptic SMD",
    "src": "TI SLVS028K POA (2-Jul-2026)",
    "trap": "Wide 5.30 mm EIAJ SO-8 PS body — does NOT fit narrow 3.91 mm SOIC-8 D pads (which mark 7705AC).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tl7705acp/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tl7705a.pdf"
  },
  {
    "mark": "LM2575HVT / -5.0 P+",
    "mpn": "LM2575HVT-5.0/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "TO-220-5 (KC/NDH)",
    "kind": "Two-line SMD",
    "src": "TI SNVS106E POA (11-Nov-2025)",
    "trap": "60 V HV 1 A 5 V buck in TO-220-5; non-HV LM2575T-5.0 maxes out at 40 V, and PDIP-16 LM2575HVN-5.0 is Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm2575hvn-5-0-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm2575-n.pdf"
  },
  {
    "mark": "OPA / 177GS",
    "mpn": "OPA177GS / OPA177GS/2K5",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Two-line SMD",
    "src": "TI SBOS008A POA (9-Nov-2025)",
    "trap": "Active G-grade SOIC-8 (+/-60 uV max VOS, MSL 3); retired PDIP-8 OPA177FP was tighter F-grade (+/-25 uV max).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa177gp/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa177.pdf"
  },
  {
    "mark": "UC2823ADW",
    "mpn": "UC2823ADW / UC2823ADWTR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 WB (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLUS334F POA (10-Oct-2026)",
    "trap": "NRND -40..85 C 1 MHz in-phase (<100% duty) PWM with 9.2/8.4 V UVLO; UC2823BDW sets 16/10 V off-line UVLO (fails 12 V start)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/uc2823adw/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/uc2823a.pdf"
  },
  {
    "mark": "70880Q1",
    "mpn": "LM70880QRRXRQ1",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-29 (RRX, 6x6 mm)",
    "kind": "Truncated MPN",
    "src": "TI SNVSBX7A POA (6-Feb-2026)",
    "trap": "8 A 80 V AEC-Q100 buck (requires 5 mOhm RS); 70860Q1 = 6 A (6 mOhm RS), 70840Q1 = 4 A (9 mOhm RS). MSL 2.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm70880qrrxrq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm70880-q1.pdf"
  },
  {
    "mark": "52A1",
    "mpn": "TMAG5273A1QDBVR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SLYS045C POA (13-Jan-2026)",
    "trap": "3D Hall sensor with factory I2C 0x35 and +/-40/80 mT range; 52A2 = +/-133/266 mT, 52B1 = 0x22, 52C1 = 0x78, 52D1 = 0x44! MSL 3.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tmag5273a1qdbvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tmag5273.pdf"
  },
  {
    "mark": "52A2",
    "mpn": "TMAG5273A2QDBVR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SLYS045C POA (13-Jan-2026)",
    "trap": "I2C 0x35 with higher +/-133/266 mT magnetic range (~3.3x lower sensitivity than 52A1).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tmag5273a1qdbvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tmag5273.pdf"
  },
  {
    "mark": "52B1",
    "mpn": "TMAG5273B1QDBVR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SLYS045C POA (13-Jan-2026)",
    "trap": "Factory I2C address 0x22 (+/-40/80 mT); NACKs firmware written for 52A1 (0x35), 52C1 (0x78) or 52D1 (0x44).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tmag5273a1qdbvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tmag5273.pdf"
  },
  {
    "mark": "52C1",
    "mpn": "TMAG5273C1QDBVR",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-6 (DBV)",
    "kind": "Cryptic SMD",
    "src": "TI SLYS045C POA (13-Jan-2026)",
    "trap": "Factory I2C address 0x78 (+/-40/80 mT); 52D1 is factory address 0x44.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tmag5273a1qdbvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tmag5273.pdf"
  },
  {
    "mark": "UCC21520A",
    "mpn": "UCC21520ADWR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 wide (DW)",
    "kind": "Truncated MPN",
    "src": "TI SLUSCJ9F POA (6-Feb-2026)",
    "trap": "5 V VDD UVLO version (6.5-25 V VDDA/B, rising 6.0 V typ, MSL 2); plain UCC21520 sets 8 V UVLO (9.2-25 V), and tube UCC21520ADW is Obsolete.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc21520dwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc21520.pdf"
  },
  {
    "mark": "28070A",
    "mpn": "UCC28070APWR / UCC28070APW",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-20 (PW)",
    "kind": "Truncated MPN",
    "src": "TI SLUSAW0C POA (7-Nov-2025)",
    "trap": "Extended 10 kHz to 300 kHz 2-phase interleaved CCM PFC controller (MSL 1); non-A mark 28070 stops at 30 kHz minimum and fails 10-29 kHz IGBT PFC stages.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc28070apwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc28070a.pdf"
  },
  {
    "mark": "28070",
    "mpn": "UCC28070PWR / UCC28070PW",
    "mfr": "Texas Instruments",
    "pkg": "TSSOP-20 (PW)",
    "kind": "Truncated MPN",
    "src": "TI SLUSAW0C POA (7-Nov-2025)",
    "trap": "Standard 30 kHz to 300 kHz interleaved PFC controller (MSL 1); do NOT substitute for 28070A (UCC28070APWR) on <30 kHz high-power IGBT PFC designs.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc28070apwr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc28070a.pdf"
  },
  {
    "mark": "TPS546B24A",
    "mpn": "TPS546B24ARVFR",
    "mfr": "Texas Instruments",
    "pkg": "LQFN-CLIP-40 (RVF, 7x5 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLUSE15A POA (6-Feb-2026)",
    "trap": "20 A stackable PMBus synchronous buck (MSL 2, RoHS Exempt); shares 40-pin 7x5 mm RVF footprint with 10 A TPS546A24A and 40 A TPS546D24A.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps546b24arvfr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps546b24a.pdf"
  },
  {
    "mark": "OPA 2134UA",
    "mpn": "OPA2134UA / OPA2134UA/2K5 / SN412008DRE4",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Two-line SMD",
    "src": "TI SBOS058B POA (19-Aug-2026)",
    "trap": "Two-line mark OPA / 2134UA (MSL 3, 168 h floor life) for dual SoundPlus FET audio op amp; NOT pin-compatible with single-channel OPA / 134UA!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa2134pa/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa2134.pdf"
  },
  {
    "mark": "OPA 134UA",
    "mpn": "OPA134UA / OPA134UA/2K5",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D)",
    "kind": "Two-line SMD",
    "src": "TI SBOS058B POA (19-Aug-2026)",
    "trap": "Two-line mark OPA / 134UA (MSL 3) for SINGLE audio op amp (Pin 6=OUT, Pin 7=V+); swapping onto dual OPA2134UA pads (Pin 7=OUT B, Pin 8=V+) shorts V+!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa2134pa/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa2134.pdf"
  },
  {
    "mark": "UCC12041Q1",
    "mpn": "UCC12041QDVERQ1",
    "mfr": "Texas Instruments",
    "pkg": "SO-MOD-16 (DVE, 10.3x7.5 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLUSEE6 POA (6-Feb-2026)",
    "trap": "AEC-Q100 3 kVRMS Basic-isolation 500 mW DC/DC bias module (MSL 3, 168 h); do NOT substitute onto 5 kVRMS Reinforced UCC12050-Q1 / UCC12051-Q1 safety barriers.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc12041qdverq1/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc12041-q1.pdf"
  },
  {
    "mark": "LM5163",
    "mpn": "LM5163DDAR",
    "mfr": "Texas Instruments",
    "pkg": "SO PowerPAD-8 (DDA)",
    "kind": "Truncated MPN",
    "src": "TI SNVSBB3A POA (8-Nov-2025)",
    "trap": "6-100 V 0.5 A synchronous COT buck (MSL 2); exposed PowerPAD EP must be soldered to GND, and do not substitute onto >0.5 A 1 A LM5164 rails.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm5163ddar/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm5163.pdf"
  },
  {
    "mark": "HC138",
    "mpn": "SN74HC138DR / SN74HC138NSR / SN74HC138PWR / SN74HC138DBR",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-16 (D) / SOP-16 (NS) / TSSOP-16 (PW) / SSOP-16 (DB)",
    "kind": "Shared Marking",
    "src": "TI SCLS107G POA (18-Sep-2026)",
    "trap": "Identical HC138 top mark spans four incompatible 16-pin SMD outlines: 3.9 mm narrow SOIC-16 (D), 5.3 mm wide SOP-16 (NS), 4.4 mm TSSOP-16 (PW) and 5.3 mm SSOP-16 (DB)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/sn74hc138dr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/sn74hc138.pdf"
  },
  {
    "mark": "TMS320 F28377DZWTS",
    "mpn": "TMS320F28377DZWTS",
    "mfr": "Texas Instruments",
    "pkg": "NFBGA-337 (ZWT, 16x16 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS880P POA (28-Feb-2026)",
    "trap": "Two-line mark TMS320 / F28377DZWTS (MSL 3, 90/JEDEC tray, -40..125 C S junction grade); distinguish from -40..105 C ZWTT and CLB-enabled F28379DZWTS.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320f28377dzwts/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320f28377d.pdf"
  },
  {
    "mark": "OUQI",
    "mpn": "OPA1662AIDGKR / OPA1662AIDGK",
    "mfr": "Texas Instruments",
    "pkg": "VSSOP-8 (DGK, 3x3 mm)",
    "kind": "Cryptic SMD",
    "src": "TI SBOS489A POA (29-Nov-2026)",
    "trap": "Cryptic 4-letter code OUQI has zero digits matching 1662 (MSL 1); SOIC-8 sibling OPA1662AIDR is marked OP1662 (MSL 2).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa1662aidgkr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa1662.pdf"
  },
  {
    "mark": "D860",
    "mpn": "DAC8560IADGKR / IB / IC / ID",
    "mfr": "Texas Instruments",
    "pkg": "VSSOP-8 (DGK, 3x3 mm)",
    "kind": "Shared Marking",
    "src": "TI SLAS464C POA (10-Nov-2025)",
    "trap": "Shared cryptic code D860 is printed identically across IA (+/-12 LSB, 25 ppm/C max), IB (+/-8 LSB, 25 ppm/C), IC (+/-12 LSB, 5 ppm/C max) and ID (+/-8 LSB, 5 ppm/C max) grades! Verify TI reel barcode. MSL 2.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/dac8560iadgkr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/dac8560.pdf"
  },
  {
    "mark": "OPA 2277U A",
    "mpn": "OPA2277UA/2K5 / OPA2277UA",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 3.9 mm)",
    "kind": "Two-line SMD",
    "src": "TI SBOS079C POA (23-Nov-2026)",
    "trap": "Three-line mark OPA / 2277U / A denotes UA grade (+/-50 uV max VOS, +/-1 uV/C max drift, MSL 3); tighter U-grade omits line-3 'A', and VSON-8 AIDRMT (mark BHZ) swaps Pin 7 & Pin 8!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa2277ua-2k5/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa2277.pdf"
  },
  {
    "mark": "OPA 2604AU",
    "mpn": "OPA2604AU/2K5 / OPA2604AU",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-8 (D, 3.9 mm)",
    "kind": "Two-line SMD",
    "src": "TI SBOS006A POA",
    "trap": "Discontinued +/-24 V Burr-Brown FET audio op-amp (two-line OPA / 2604AU, MSL 3) — high grey-market remark risk; verify JFET pA Ib & mold geometry.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa2604au-2k5/",
    "datasheetUrl": "https://web.archive.org/web/20180517093902id_/http://www.ti.com:80/lit/ds/symlink/opa2604.pdf"
  },
  {
    "mark": "UCC14340-Q1",
    "mpn": "UCC14340QDWNR (UCC14340QDWNRQ1)",
    "mfr": "Texas Instruments",
    "pkg": "SO-MOD-36 (DWN)",
    "kind": "Truncated MPN",
    "src": "TI SLUSEV9A POA (6-Feb-2026)",
    "trap": "15 V-input 3 kVRMS Basic isolated bias module (MSL 3, 750/reel); do not mix with 24 V-input UCC14240-Q1 or 5 kVRMS Reinforced UCC14341-Q1.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc14340qdwnr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc14340-q1.pdf"
  },
  {
    "mark": "M430F2418T",
    "mpn": "MSP430F2418TPMR / MSP430F2418TPM",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-64 (PM, 10x10 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLAS541M POA (9-Nov-2025)",
    "trap": "Trailing 'T' confirms -40..+105 C extended industrial grade (MSL 3, 116 KB Flash + 8 KB RAM); beware M430F2419T halves SRAM to 4 KB!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/msp430f2418tpmr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/msp430f2418.pdf"
  },
  {
    "mark": "F28335PGFA",
    "mpn": "TMS320F28335PGFA",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-176 (PGF, 24x24 mm)",
    "kind": "Truncated MPN",
    "src": "TI SPRS439Q POA (7-Nov-2025)",
    "trap": "Drops 'TMS320' prefix on 176-LQFP top mark (MSL 3, -40..85 C, 150 MHz FPU); distinguish from fixed-point F28232PGFA and -40..125 C HLQFP F28335PTPS.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320f28335pgfa/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320f28335.pdf"
  },
  {
    "mark": "320F2810PBKA",
    "mpn": "TMS320F2810PBKA",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-128 (PBK, 14x14 mm)",
    "kind": "Truncated MPN",
    "src": "TI SPRS174V POA (18-Sep-2026)",
    "trap": "Drops 'TMS' prefix on 128-LQFP (MSL 2, -40..85 C, 64Kx16 Flash); PBKS/PBKQ extend temp to -40..125 C while 320F2811PBKA doubles Flash.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320f2810pbka/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320f2810.pdf"
  },
  {
    "mark": "TMS320VC33PGE A120",
    "mpn": "TMS320VC33PGEA120",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-144 (PGE, 20x20 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS087E POA (1-Nov-2025)",
    "trap": "Second line 'A120' confirms -40..+100 C industrial 120 MFLOPS grade (MSL 1); commercial PGE120 omits 'A120' and 150 MFLOPS prints '-150'.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320vc33pgea120/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320vc33.pdf"
  },
  {
    "mark": "TMS320C55 32AZAY05",
    "mpn": "TMS320C5532AZAY05",
    "mfr": "Texas Instruments",
    "pkg": "NFBGA-144 (ZAY, 12x12 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS737C POA (10-Nov-2025)",
    "trap": "Splits family across two lines (TMS320C55 / 32AZAY05): 50 MHz, -10..+70 C, MSL 3; industrial -40..+85 C prints 32AZAYA05 and 100 MHz prints 32AZAY10.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320c5532azay05/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320c5532.pdf"
  },
  {
    "mark": "DM6446BZWT",
    "mpn": "TMS320DM6446BZWT",
    "mfr": "Texas Instruments",
    "pkg": "NFBGA-361 (ZWT, 16x16 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS283H POA (7-Nov-2026)",
    "trap": "Multi-line mark DM6446BZWT / TMS320 / DAVINCI (silicon rev B 2.3, 594/297 MHz, 0..85 C, MSL 3); distinguish from 810 MHz DM6446BZWT8 and -40..105 C DM6446BZWTA.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320dm6446bzwt/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320dm6446.pdf"
  },
  {
    "mark": "TMS320 C6746EZCE D450",
    "mpn": "TMS320C6746EZCED4",
    "mfr": "Texas Instruments",
    "pkg": "NFBGA-361 (ZCE, 13x13 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS591F POA (7-Oct-2025)",
    "trap": "Line 3 prints 'D450' for the 456 MHz -40..90 C 'D4' order code (0.65 mm ZCE-361, MSL 3); 375 MHz -40..105 C EZCEA3 prints 'A375'.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320c6746ezced4/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320c6746.pdf"
  },
  {
    "mark": "TMS320 C6747DZKBD4",
    "mpn": "TMS320C6747DZKBD4",
    "mfr": "Texas Instruments",
    "pkg": "PBGA-256 (ZKB, 17x17 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS377F POA (10-Nov-2025)",
    "trap": "456 MHz (1.3 V CVDD) -40..90 C TJ D4 grade in 1.0 mm 256-ball ZKB BGA (MSL 3); 375 MHz extended A3 prints C6747DZKBA3, and 361-ball DDR2 C6746EZCED4 is NOT pin-compatible.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320c6747dzkbd4/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320c6747.pdf"
  },
  {
    "mark": "320F28062PZT",
    "mpn": "TMS320F28062PZT / TMS320F28062PZTR",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-100 (PZ, 14x14 mm)",
    "kind": "Truncated MPN",
    "src": "TI SPRS698J POA (9-Nov-2025)",
    "trap": "Drops 'TMS' prefix on unpadded LQFP-100 PZ (shared across 90/tray PZT & 1000/reel PZTR, MSL 3); exposed-PowerPAD HTQFP-100 sibling TMS320F28062PZPS prints F28062PZPS.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320f28062pzt/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320f28062.pdf"
  },
  {
    "mark": "F28054FPNQ TMS320",
    "mpn": "TMS320F28054FPNQ",
    "mfr": "Texas Instruments",
    "pkg": "LQFP-80 (PN, 12x12 mm)",
    "kind": "Two-line SMD",
    "src": "TI SPRS797F POA (31-Oct-2025)",
    "trap": "AEC-Q100 Grade 1 (-40..125 C) 60 MHz InstaSPIN-FOC MCU w/ 4x PGAs (MSL 3); catalog -40..105 C prints F28054FPNT and InstaSPIN-MOTION prints F28054MPNQ.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tms320f28054fpnq/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tms320f28054f.pdf"
  },
  {
    "mark": "S52892",
    "mpn": "TPS552892RYQR",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-HR-21 (RYQ, 3x5 mm)",
    "kind": "Truncated MPN",
    "src": "TI SLVSH28A POA (9-Nov-2025)",
    "trap": "Drops 'TP' and first '5': analog-FB 36 V 8 A 4-switch buck-boost in 21-pin 3x5 mm HotRod QFN (MSL 2); I2C-controlled TPS55289RYQR prints S55289 and swaps Pins 14/15/2 to SCL/SDA/ADDR!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps552892ryqr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps552892.pdf"
  },
  {
    "mark": "OPA 2675",
    "mpn": "OPA2675RGVR",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-16 (RGV, 4x4 mm)",
    "kind": "Two-line SMD",
    "src": "TI SBOSAA5C POA (9-Nov-2025)",
    "trap": "Dual +/-1000 mA 730 MHz current-feedback line driver (MSL 2); VQFN-16 Exposed Thermal Pad 17 is internally tied to -VS (Pin 7), NOT 0 V GND!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/opa2675rgvr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/opa2675.pdf"
  },
  {
    "mark": "UC23525C",
    "mpn": "UCC23525CDWYR",
    "mfr": "Texas Instruments",
    "pkg": "Stretched SOIC-6 (DWY)",
    "kind": "Truncated MPN",
    "src": "TI SLUSF58B POA (7-Nov-2025)",
    "trap": "Drops second 'C' in UCC: 5 A / 5 A 5 kVRMS opto-compatible gate driver (12 V UVLO, MSL 2); note max reverse input VR is 6 V vs 13 V on 1.5A/2A UCC23511DWYR (mark UCC23511).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc23525cdwyr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc23525.pdf"
  },
  {
    "mark": "UCC256402",
    "mpn": "UCC256402DDBR / UCC256402DDBT",
    "mfr": "Texas Instruments",
    "pkg": "SOIC-14 High-Clearance (DDB)",
    "kind": "Shared Package Mark",
    "src": "TI SLUSD90F POA (3-Jun-2026)",
    "trap": "Shared across 2500/reel DDBR & 250/reel DDBT (Pins 2 & 13 removed, MSL 2); BLK-OVP variant prints UCC256402A and X-cap discharge sibling prints UCC256404.",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/ucc256402ddbr/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/ucc256402.pdf"
  },
  {
    "mark": "TPS6 5131",
    "mpn": "TPS65131RGER",
    "mfr": "Texas Instruments",
    "pkg": "VQFN-24 (RGE, 4x4 mm)",
    "kind": "Two-line SMD",
    "src": "TI SLVS493E POA (25-Apr-2026)",
    "trap": "Splits MPN across two lines (TPS6 / 5131, MSL 2) for the 1.95 A switch-limit +/-15 V split-rail converter; never confuse with 0.8 A TPS65130RGER (mark TPS6 / 5130)!",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/tps65131rger/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/tps65131.pdf"
  },
  {
    "mark": "RCC",
    "mpn": "LM4050CEM3X-2.5/NOPB / LM4050CEM3-2.5/NOPB",
    "mfr": "Texas Instruments",
    "pkg": "SOT-23-3 (DBZ)",
    "kind": "Cryptic SMD",
    "src": "TI SNOS455H POA (14-Oct-2025)",
    "trap": "Cryptic SOT-23-3 code: RC = 2.500 V catalog LM4050-N, trailing C = +/-0.5% grade (A=RCA, B=RCB, Q1 2.5V=RTC, Q1 5.0V LM4050QCEM3X5.0/NOPB=RVC).",
    "pageUrl": "https://www.partvane.com/parts/texas-instruments/lm4050cem3x-2-5-nopb/",
    "datasheetUrl": "https://www.ti.com/lit/ds/symlink/lm4050-n.pdf"
  },
  {
    "mark": "P",
    "mpn": "ESDA25P35-1U1M",
    "mfr": "STMicroelectronics",
    "pkg": "QFN-2L (1.6x1.0 mm)",
    "kind": "Cryptic SMD",
    "src": "ST DS14419 Rev 4 Table 13 (Mar 2025)",
    "trap": "Single-letter QFN-2L 1610 mark 'P' (rotatable by 90 deg) for 22 V VRM / 35 A unidirectional surge TVS; 18 V ESDA20P50 prints 'R', 15 V ESDA17P50 prints 'L', and 6.3 V/13.2 V share 'J'!",
    "pageUrl": "https://www.partvane.com/parts/stmicroelectronics/esda25p35-1u1m/",
    "datasheetUrl": "https://www.st.com/resource/en/datasheet/esda25p35-1u1m.pdf"
  }
];
function norm(s) {
  return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function lookupTopMarking(rawInput) {
  const s = String(rawInput || '').trim().toUpperCase();
  if (!s) {
    return { input: '', ok: false, error: 'Empty input', matches: [], dateTokens: [], shareUrl: '' };
  }
  const tokens = s.split(/[\s/,;|]+/).filter(Boolean);
  const fullNorm = norm(s);
  const matches = [];
  const usedIdx = new Set();

  for (const m of VERIFIED_TOP_MARKINGS) {
    const mNorm = norm(m.mark);
    const mpnNorm = norm(m.mpn);
    let matched = false;
    let matchReason = '';

    if (mNorm === fullNorm) {
      matched = true;
      matchReason = 'Exact top-marking match';
    } else if (
      m.pat &&
      tokens.some((t, ix) => {
        if (new RegExp(m.pat).test(t)) {
          usedIdx.add(ix);
          return true;
        }
        return false;
      })
    ) {
      matched = true;
      matchReason = `Matches datasheet wildcard pattern (${m.mark})`;
    } else if (tokens.length > 1) {
      for (let i = 0; i < tokens.length; i++) {
        if (norm(tokens[i]) === mNorm) {
          matched = true;
          usedIdx.add(i);
          matchReason = `Matched device-code token ${tokens[i]}`;
        }
        if (i + 1 < tokens.length && norm(tokens[i] + tokens[i + 1]) === mNorm) {
          matched = true;
          usedIdx.add(i);
          usedIdx.add(i + 1);
          matchReason = `Matched two-line marking ${m.mark}`;
        }
      }
    }

    if (!matched && fullNorm.length >= 3 && (mpnNorm.includes(fullNorm) || (mNorm.startsWith(fullNorm) && fullNorm.length >= 2))) {
      matched = true;
      matchReason = mpnNorm.includes(fullNorm) ? 'Reverse MPN-to-marking lookup' : 'Prefix marking match';
    }

    if (matched) {
      matches.push({ ...m, matchReason });
    }
  }

  const dateTokens = [];
  tokens.forEach((t, ix) => {
    if (usedIdx.has(ix) && matches.length === 1 && norm(matches[0].mark) === norm(t)) return;
    if (/^(?:[0-9]{3,5}|[0-9]{2}\+)$/.test(t) && (!matches.length || norm(matches[0].mark) !== t)) {
      dateTokens.push(t);
    }
  });

  return {
    input: s,
    ok: matches.length > 0,
    matches,
    dateTokens,
    shareUrl: `https://www.partvane.com/tools/ic-marking-decoder/?m=${encodeURIComponent(s)}`,
  };
}
