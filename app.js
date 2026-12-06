(() => {
  "use strict";

  let currentLang = "en";
  let activeFaultKey = "misfire";

  // Static UI translations (EN + Sinhala)
  const i18n = {
    en: {
      nav_services: "Services",
      nav_machinery: "Machinery",
      nav_diagnostics: "Fault Checker",
      nav_youtube: "YouTube",
      nav_process: "Lab Process",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      nav_cta: "Book Bench Test",
      hero_badge: "MALDIVES ECU LAB • REPAIR & PROGRAMMING • 12-MO WARRANTY",
      hero_title: "Precision ECU Repair, Programming & Chip-Level Diagnostics",
      hero_subtitle:
        "Save up to 70% compared to dealership unit replacements. We restore water-damaged or dead ECUs, perform full ECU programming & re-flashing, TCU repairs, and immobilizer coding across the Maldives.",
      hero_cta_primary: "Check Your ECU Fault",
      hero_cta_secondary: "Send ECU by Courier / Book Bay",
      stat_1: "ECUs Restored",
      stat_2: "Avg Turnaround",
      stat_3: "Lab Warranty",
      brands_label: "SUPPORTED ECU ARCHITECTURES & VEHICLE MANUFACTURERS",
      services_tag: "SPECIALIST CAPABILITIES",
      services_title: "Complete Automotive Electronics Restoration",
      services_desc:
        "Every unit is tested under real load and thermal conditions before leaving our ESD-safe workbench.",
      srv_1_title: "Engine ECU / ECM Repair",
      srv_1_desc:
        "Fixing no-start faults, burnt injector or ignition coil drivers, 5V sensor reference drops, throttle body circuit failures, and water-damaged PCBs.",
      srv_prog_title: "ECU Programming & Re-Flashing",
      srv_prog_desc:
        "OEM software updates, OBD & Bench/Boot flashing, injector & VIN coding, checksum correction, Stage 1 calibration, and DPF/EGR/AdBlue programming solutions.",
      srv_2_title: "ECU Cloning & Virginizing",
      srv_2_desc:
        "Full EEPROM, D-Flash, and P-Flash data transfer to a replacement donor ECU—plug-and-play without losing original VIN or immobilizer pairing.",
      srv_3_title: "Immobilizer & Smart Key Programming",
      srv_3_desc:
        "Resolving flashing security lights, lost sync after battery drain, BMW CAS/FEM/BDC, Mercedes EIS/ESL, and smart key ECU programming.",
      srv_4_title: "TCU / Gearbox Repair & Programming",
      srv_4_desc:
        "DSG DQ200/DQ250 mechatronic repairs & flashing, CVT pressure sensor faults, Mercedes 7G-Tronic conductor plates, and limp-mode solenoid drivers.",
      srv_5_title: "Hybrid, EV, ABS & SRS Modules",
      srv_5_desc:
        "Toyota/Honda hybrid inverter PCBs & BMS battery ECUs, ABS pump driver repairs, Body Control Modules (BCM), and clean Airbag SRS crash data resets.",
      mach_tag: "HEAVY EQUIPMENT & GENSET DIAGNOSTICS",
      mach_title: "Heavy Machinery, Trucks & Deep Sea Controller Scanning",
      mach_desc:
        "On-site and bench diagnostics, ECM repair, and programming across the Maldives for construction excavators, diesel trucks, marine engines, and Deep Sea generator controllers.",
      mach_card1_t: "Excavators, Loaders & Construction Fleet",
      mach_card1_d:
        "Live hydraulic pump & engine ECM fault scanning, common-rail injector coding, throttle/governor actuator diagnostics, and controller repair for Komatsu, Hitachi, Caterpillar, Kobelco, and Volvo machines.",
      mach_card2_t: "Deep Sea (DSE) Generators & Heavy Trucks",
      mach_card2_d:
        "Deep Sea Electronics (DSE) module diagnostics, firmware & ATS configuration, plus Hino & Volvo commercial truck ECM repair, DPR/DPF resets, and CAN-Bus troubleshooting.",
      mb_komatsu: "Excavators & Loaders Scan / ECM",
      mb_hitachi: "ZX Series Hydraulic & Engine ECU",
      mb_cat: "CAT ET Diagnostics, Flash & ECM",
      mb_hino: "Hino DX2 Scan, DPR & Common-Rail",
      mb_kobelco: "SK Mechatronic & Engine Scan",
      mb_volvo: "Volvo CE, Trucks & Penta Marine",
      mb_dse: "Generator Controller Scan & Config",
      yt_tag: "YOUTUBE LAB CHANNEL",
      yt_title: "Watch Our ECU Repairs & Field Scans on YouTube",
      yt_desc:
        "Step-by-step ECU micro-soldering, programming demos, and Komatsu / CAT / Hino / Deep Sea diagnostic walkthroughs by Dinesh Madushanka.",
      yt_btn: "Subscribe on YouTube",
      yt_v1_t: "Water-Damaged ECU 5V Rail & IC Micro-Soldering",
      yt_v1_d: "Thermal fault tracing, ultrasonic PCB cleaning, and live oscilloscope verification.",
      yt_v2_t: "Komatsu, Hitachi & Caterpillar Hydraulic ECM Scanning",
      yt_v2_d: "Diagnosing J1939 CAN faults, solenoid drivers, and common-rail pressure errors.",
      yt_v3_t: "Deep Sea (DSE) Genset & Hino / Volvo ECU Programming",
      yt_v3_d: "Generator controller setup, ECM re-flashing, and commercial truck fault recovery.",
      cnt_yt_t: "YouTube Channel",
      diag_tag: "INTERACTIVE PRE-CHECK",
      diag_title: "Instant ECU Fault & Repairability Checker",
      diag_desc:
        "Select a vehicle symptom or OBD-II fault code below to see the likely PCB cause, repair feasibility, and estimated turnaround.",
      diag_symptom_label: "1. Choose Primary Symptom",
      sym_misfire: "No Spark / Misfire Driver",
      sym_no_comm: "No OBD / Scanner Comm",
      sym_water: "Water / Flood Corrosion",
      sym_immo: "Immobilizer / Security Lock",
      sym_tcu: "Gearbox Stuck in Limp Mode",
      sym_p0606: "Internal Checksum / P0606",
      diag_dtc_label: "2. Or Quick-Select / Enter OBD-II Fault Code",
      diag_analyze_btn: "Analyze",
      res_lbl_pcb: "LIKELY PCB COMPONENT",
      res_lbl_method: "LAB SOLUTION",
      res_lbl_time: "EST. TURNAROUND",
      res_cta_quote: "Request Quote for This Fault",
      res_cta_whatsapp: "WhatsApp Dinesh (+960 751 2539)",
      vis_cap_1: "OEM-grade BGA & SMD rework under stereo microscope",
      vis_cap_2: "Live waveform & road-load confirmation",
      proc_tag: "HOW WE WORK",
      proc_title: "4-Stage Lab Verification Protocol",
      proc_desc:
        "We never guess or blindly swap parts. Every ECU undergoes a documented engineering workflow.",
      step_1_t: "Bench Pinout & Full Data Backup",
      step_1_d:
        "Before touching the board, we connect via OEM pinout to read current draw, CAN activity, and back up your EEPROM/Flash so vehicle data is 100% safe.",
      step_2_t: "Thermal Imaging & Curve Tracing",
      step_2_d:
        "Using FLIR thermal cameras and multi-channel oscilloscopes, we pinpoint shorted regulators, cracked solder joints, and corroded PCB vias.",
      step_3_t: "OEM-Spec Component Repair",
      step_3_d:
        "Failed automotive-temp-rated ICs are replaced with genuine OEM components, cleaned ultrasonically, and sealed with protective conformal coating.",
      step_4_t: "Simulated Load & Heat-Soak Test",
      step_4_d:
        "We simulate crank/cam signals, injector loads, and operating temperatures on our ECU rig to guarantee zero intermittent failures.",
      price_tag: "TRANSPARENT BENCH RATES",
      price_title: "Clear Service Tiers — Zero Guesswork",
      price_desc:
        "Diagnostic fee is waived in full when you proceed with the repair. All repairs include our 12-month seal & workmanship warranty.",
      tier_1_tag: "TIER 01",
      tier_1_name: "Bench Diagnostic & Data Backup",
      tier_1_price: "Standard Fee",
      tier_1_note: "(Waived upon repair)",
      t1_f1: "Full CAN-Bus & power rail bench test",
      t1_f2: "Thermal & microscopic board inspection",
      t1_f3: "Complete EEPROM / Flash backup report",
      t1_f4: "Clear repairability & exact cost quote",
      tier_btn: "Book Diagnostic",
      tier_popular: "MOST COMMON",
      tier_2_tag: "TIER 02",
      tier_2_name: "Component-Level ECU / TCU Repair",
      tier_2_price: "Up to 70% Less",
      tier_2_note: "than new OEM unit",
      t2_f1: "Genuine automotive IC / MOSFET replacement",
      t2_f2: "Ultrasonic cleaning & trace restoration",
      t2_f3: "Simulated engine load & heat-soak test",
      t2_f4: "12-Month Lab Warranty certificate",
      tier_2_btn: "Get Repair Quote",
      tier_3_tag: "TIER 03",
      tier_3_name: "ECU Programming, Cloning & Coding",
      tier_3_price: "Plug & Play",
      tier_3_note: "software flashing & donor ECUs",
      t3_f1: "1:1 EEPROM, D-Flash & P-Flash cloning",
      t3_f2: "ECU / TCU re-flashing & OEM software updates",
      t3_f3: "VIN, immobilizer & injector coding",
      t3_f4: "Performance & DPF/EGR programming options",
      tier_3_btn: "Book Programming",
      cases_tag: "RECENT LAB RECOVERIES",
      cases_title: "Real Faults Solved on Our Bench",
      case_1_t: "Flood Water Damage & Dead 5V Rail",
      case_1_d:
        "Restored corroded multi-layer PCB traces, replaced blown power management IC, and waterproof-sealed the housing. Saved the owner from a costly full ECU + key set replacement.",
      case_2_t: "No Gear Selection & U0101 Lost Comm",
      case_2_d:
        "Diagnosed cracked internal aluminum bond wires and voltage regulator fault inside the mechatronic TCU. Repaired and bench-tested all solenoid channels.",
      case_3_t: "DCT Actuator Driver & BMS Calibration",
      case_3_d:
        "Replaced burnt actuator phase driver IC and recalibrated clutch & hybrid battery control parameters cleanly without replacing the entire assembly.",
      faq_tag: "COMMON QUESTIONS",
      faq_title: "Before You Send Your ECU",
      faq_1_q: "Do I need to bring the entire vehicle, or can I courier just the ECU?",
      faq_1_a:
        "In most cases, you can remove the ECU and courier it directly to our lab. Our bench testing rigs simulate vehicle power, CAN-bus, and sensor signals. For immobilizer pairing or full-car wiring issues, bringing the vehicle (or sending the ECU + key/IMMO box together) is recommended.",
      faq_2_q: "Will my car keys and immobilizer still work after repair or cloning?",
      faq_2_a:
        "Yes. Because we back up and preserve your original EEPROM/Flash security data, your repaired or cloned ECU remains 100% matched to your existing keys and dashboard—just plug it back in and start.",
      faq_3_q: "What happens if an ECU is burned beyond repair?",
      faq_3_a:
        "If the main multi-layer PCB or processor core is physically destroyed, we extract the surviving memory data and clone it onto a healthy used donor ECU so you still avoid expensive brand-new dealership coding.",
      faq_4_q: "How do I avoid damaging the repaired ECU again?",
      faq_4_a:
        "Always inspect external coils, injectors, alternator voltage, and wiring harnesses before reinstalling a repaired ECU. We include a Pinout Check Report telling you exactly which external circuit caused the failure so your mechanic can clear any short first.",
      cnt_tag: "GET IN TOUCH",
      cnt_title: "Book a Bench Test or Request an Estimate",
      cnt_desc:
        "Share your vehicle model, ECU part number (if visible on the sticker), and fault codes. Our lead electronics technician will reply with turnaround and pricing.",
      cnt_person_t: "Lead ECU Specialist & Contact Person",
      cnt_loc_t: "Service Coverage & Drop-Off",
      cnt_loc_d: "Maldives (Nationwide boat/air courier & island ECU drop-off)",
      cnt_phone_t: "Mobile & WhatsApp Bench Desk",
      cnt_email_t: "Direct Lab Email",
      cnt_gar_t: "Trade & Garage Partnerships",
      cnt_gar_d: "Priority turnaround for partner garages & auto electricians across the Maldives.",
      frm_name: "Your Name / Garage",
      frm_phone: "Phone / WhatsApp",
      frm_vehicle: "Vehicle Make, Model & Year",
      frm_ecu: "ECU Part No. (Optional)",
      frm_notes: "Fault Codes & Symptoms",
      frm_submit: "Submit Bench Request",
      foot_tag: "Precision Automotive ECU Repair, Programming, Cloning & Bench Testing.",
    },
    si: {
      nav_services: "සේවාවන්",
      nav_machinery: "යන්ත්‍ර සූත්‍ර",
      nav_diagnostics: "දෝෂ පරීක්ෂාව",
      nav_youtube: "YouTube",
      nav_process: "ක්‍රියාවලිය",
      nav_pricing: "ගාස්තු",
      nav_faq: "ප්‍රශ්න",
      nav_cta: "වෙන්කරවා ගන්න",
      hero_badge: "MALDIVES ECU LAB • අලුත්වැඩියා සහ PROGRAMMING • මාස 12 වගකීම",
      hero_title: "සුපිරි තත්ත්වයේ ECU අලුත්වැඩියාව, ECU Programming සහ දෝෂ විශ්ලේෂණය",
      hero_subtitle:
        "අලුත් ECU එකක් මිලදී ගැනීමට යන වියදමින් 70% ක් දක්වා ඉතිරි කරගන්න. මාලදිවයින පුරා ජලයෙන් හානි වූ ECU අලුත්වැඩියාව, ECU Programming/Flashing, TCU සහ Immobilizer සේවා සපයනු ලැබේ.",
      hero_cta_primary: "ECU දෝෂය පරීක්ෂා කරන්න",
      hero_cta_secondary: "කුරියර් මගින් එවන්න / වෙන්කරන්න",
      stat_1: "අලුත්වැඩියා කළ ECU",
      stat_2: "සාමාන්‍ය කාලය",
      stat_3: "විද්‍යාගාර වගකීම",
      brands_label: "සහාය දක්වන ECU පද්ධති සහ වාහන වර්ග",
      services_tag: "විශේෂිත හැකියාවන්",
      services_title: "සම්පූර්ණ වාහන ඉලෙක්ට්‍රොනික අලුත්වැඩියා සේවා",
      services_desc:
        "සෑම ECU ඒකකයක්ම භාරදීමට පෙර සැබෑ ධාරා (load) සහ උෂ්ණත්ව තත්ත්ව යටතේ බෙන්ච් පරීක්ෂාවට ලක් කෙරේ.",
      srv_1_title: "Engine ECU / ECM අලුත්වැඩියාව",
      srv_1_desc:
        "වාහනය ස්ටාර්ට් නොවීම, Injector / Ignition Coil drivers පිළිස්සීම, 5V sensor වෝල්ටීයතා බිඳවැටීම් සහ ජලයෙන් හානි වූ PCB පුවරු අලුත්වැඩියාව.",
      srv_prog_title: "ECU Programming සහ Re-Flashing",
      srv_prog_desc:
        "OEM මෘදුකාංග යාවත්කාලීන කිරීම, OBD සහ Bench Flashing, Injector/VIN Coding, Stage 1 Calibration සහ DPF/EGR/AdBlue programming විසඳුම්.",
      srv_2_title: "ECU Cloning සහ Virginizing",
      srv_2_desc:
        "පැරණි ECU එකේ EEPROM සහ Flash දත්ත 100% ක්ම වෙනත් ECU එකකට පිටපත් කිරීම. VIN සහ යතුරු කේත වෙනස් නොවී කෙලින්ම සවිකළ හැක.",
      srv_3_title: "Immobilizer සහ Smart Key Programming",
      srv_3_desc:
        "Security light දැල්වීම, බැටරි බැසීමෙන් පසු IMMO දෝෂ, BMW CAS/FEM, Mercedes EIS/ESL සහ Smart Key ECU programming සේවා.",
      srv_4_title: "TCU / ගියර් පෙට්ටි අලුත්වැඩියාව සහ Programming",
      srv_4_desc:
        "DSG DQ200/DQ250 Mechatronic අලුත්වැඩියා සහ Flashing, CVT පීඩන සංවේදක දෝෂ, 7G-Tronic සහ Limp Mode solenoid driver අලුත්වැඩියාව.",
      srv_5_title: "Hybrid, EV, ABS සහ SRS මොඩියුල",
      srv_5_desc:
        "Toyota/Honda Hybrid Inverter PCB සහ BMS බැටරි ECU, ABS පොම්ප driver දෝෂ, BCM සහ Airbag SRS Crash Data ඉවත් කිරීම.",
      mach_tag: "බර යන්ත්‍ර සහ ජෙනරේටර් පරීක්ෂාව",
      mach_title: "Heavy Machinery, Trucks සහ Deep Sea Controller Scanning",
      mach_desc:
        "මාලදිවයින පුරා Komatsu, Hitachi, Caterpillar, Hino, Kobelco, Volvo යන්ත්‍ර සූත්‍ර සහ Deep Sea (DSE) ජෙනරේටර් පාලක පද්ධති Scan කිරීම, අලුත්වැඩියාව සහ Programming සේවා.",
      mach_card1_t: "Excavators, Loaders සහ ඉදිකිරීම් යන්ත්‍ර සූත්‍ර",
      mach_card1_d:
        "Komatsu, Hitachi, Caterpillar, Kobelco සහ Volvo යන්ත්‍රවල Hydraulic pump සහ Engine ECM දෝෂ පරීක්ෂාව, Injector coding සහ ECU අලුත්වැඩියාව.",
      mach_card2_t: "Deep Sea (DSE) ජෙනරේටර් සහ Hino / Volvo ට්‍රක් රථ",
      mach_card2_d:
        "Deep Sea Electronics (DSE) ජෙනරේටර් controller diagnostics, ATS/Firmware සැකසුම්, සහ Hino / Volvo ට්‍රක් ECM අලුත්වැඩියා හා DPR/DPF විසඳුම්.",
      mb_komatsu: "Excavator සහ Loader Scan / ECM",
      mb_hitachi: "ZX Series Hydraulic සහ Engine ECU",
      mb_cat: "CAT ET පරීක්ෂාව, Flash සහ ECM",
      mb_hino: "Hino DX2 Scan, DPR සහ Common-Rail",
      mb_kobelco: "SK Mechatronic සහ Engine Scan",
      mb_volvo: "Volvo CE, Trucks සහ Penta Marine",
      mb_dse: "Generator Controller Scan සහ Config",
      yt_tag: "YOUTUBE නාලිකාව",
      yt_title: "අපගේ ECU අලුත්වැඩියා සහ Machinery Scan වීඩියෝ නරඹන්න",
      yt_desc:
        "දිනේෂ් මධුශංක විසින් සිදුකරන ECU micro-soldering, ECU programming සහ Komatsu / CAT / Hino / Deep Sea scanning වීඩියෝ YouTube නාලිකාවෙන් බලන්න.",
      yt_btn: "YouTube Subscribe කරන්න",
      yt_v1_t: "ජලයෙන් හානි වූ ECU 5V Rail සහ IC Micro-Soldering",
      yt_v1_d: "Thermal පරීක්ෂාව, Ultrasonic පිරිසිදු කිරීම සහ Oscilloscope තහවුරු කිරීම.",
      yt_v2_t: "Komatsu, Hitachi සහ Caterpillar Hydraulic ECM Scanning",
      yt_v2_d: "J1939 CAN දෝෂ, Solenoid drivers සහ Common-rail පීඩන දෝෂ හඳුනාගැනීම.",
      yt_v3_t: "Deep Sea (DSE) Genset සහ Hino / Volvo ECU Programming",
      yt_v3_d: "Generator controller සැකසීම, ECM Re-flashing සහ ට්‍රක් රථ දෝෂ විසඳීම.",
      cnt_yt_t: "YouTube නාලිකාව",
      diag_tag: "ක්ෂණික පූර්ව පරීක්ෂාව",
      diag_title: "ECU දෝෂ සහ අලුත්වැඩියා හැකියාව පරීක්ෂා කරන්න",
      diag_desc:
        "පහත රෝග ලක්ෂණයක් හෝ OBD-II Fault Code එකක් තෝරා ECU එකේ හේතුව සහ අලුත්වැඩියා කාලය බලාගන්න.",
      diag_symptom_label: "1. ප්‍රධාන රෝග ලක්ෂණය තෝරන්න",
      sym_misfire: "Spark / Injector පල්ස් නැත",
      sym_no_comm: "Scanner එක සම්බන්ධ නොවේ",
      sym_water: "ජලය හෝ මලකඩ හානි",
      sym_immo: "Immobilizer / Key Lock",
      sym_tcu: "Gearbox Limp Mode වැටීම",
      sym_p0606: "අභ්‍යන්තර දෝෂ / P0606",
      diag_dtc_label: "2. හෝ OBD-II Fault Code එක ඇතුළත් කරන්න",
      diag_analyze_btn: "විශ්ලේෂණය",
      res_lbl_pcb: "දෝෂ සහිත PCB කොටස",
      res_lbl_method: "විද්‍යාගාර විසඳුම",
      res_lbl_time: "ගතවන කාලය",
      res_cta_quote: "මෙම දෝෂයට මිල ගණන් ඉල්ලන්න",
      res_cta_whatsapp: "WhatsApp දිනේෂ් (+960 751 2539)",
      vis_cap_1: "අන්වීක්ෂය යටතේ OEM මට්ටමේ BGA සහ SMD පෑස්සුම් කටයුතු",
      vis_cap_2: "සජීවී Waveform සහ වාහන පරීක්ෂාව",
      proc_tag: "අපගේ ක්‍රියාවලිය",
      proc_title: "පියවර 4ක විද්‍යාගාර පරීක්ෂණ ක්‍රමවේදය",
      proc_desc:
        "අනුමාන මත කොටස් මාරු නොකර, සෑම ECU එකක්ම විද්‍යාත්මක ක්‍රමවේදයකට අනුව පරීක්ෂා කෙරේ.",
      step_1_t: "Bench Pinout සහ දත්ත Backup කිරීම",
      step_1_d:
        "පුවරුව අලුත්වැඩියා කිරීමට පෙර OEM pinout හරහා සම්බන්ධ කර EEPROM/Flash දත්ත සම්පූර්ණයෙන්ම ආරක්ෂිතව Backup කරනු ලැබේ.",
      step_2_t: "Thermal Camera සහ Oscilloscope පරීක්ෂාව",
      step_2_d:
        "Thermal කැමරා සහ Oscilloscope භාවිතයෙන් short වූ IC, පිපිරුණු පෑස්සුම් ස්ථාන සහ විඛාදනය වූ PCB මාර්ග හරියටම හඳුනා ගැනේ.",
      step_3_t: "OEM ප්‍රමිතියෙන් කොටස් අලුත්වැඩියාව",
      step_3_d:
        "දෝෂ සහිත IC වෙනුවට නියම OEM කොටස් යොදා, Ultrasonic ක්‍රමයට පිරිසිදු කර ආරක්ෂිත Conformal Coating ආලේප කෙරේ.",
      step_4_t: "Load Simulation සහ Heat-Soak පරීක්ෂාව",
      step_4_d:
        "අපගේ ECU Test Rig එක මත Crank/Cam සංඥා සහ උෂ්ණත්වය ලබාදී නැවත දෝෂ ඇති නොවන බව තහවුරු කෙරේ.",
      price_tag: "පැහැදිලි මිල ගණන්",
      price_title: "විනිවිද පෙනෙන සේවා පැකේජ",
      price_desc:
        "අලුත්වැඩියාව සිදුකරන්නේ නම් පරීක්ෂණ ගාස්තුව සම්පූර්ණයෙන්ම නිදහස් කෙරේ. සියලුම අලුත්වැඩියාවන් සඳහා මාස 12ක වගකීමක් හිමිවේ.",
      tier_1_tag: "පැකේජය 01",
      tier_1_name: "Bench පරීක්ෂාව සහ දත්ත Backup",
      tier_1_price: "මූලික ගාස්තුව",
      tier_1_note: "(අලුත්වැඩියාවේදී අය නොකෙරේ)",
      t1_f1: "සම්පූර්ණ CAN-Bus සහ වෝල්ටීයතා පරීක්ෂාව",
      t1_f2: "Thermal සහ අන්වීක්ෂ පුවරු පරීක්ෂාව",
      t1_f3: "EEPROM / Flash දත්ත Backup වාර්තාව",
      t1_f4: "අලුත්වැඩියා හැකියාව සහ නිවැරදි ඇස්තමේන්තුව",
      tier_btn: "පරීක්ෂාව වෙන්කරන්න",
      tier_popular: "බහුලව තෝරාගන්නා",
      tier_2_tag: "පැකේජය 02",
      tier_2_name: "Component මට්ටමේ ECU / TCU අලුත්වැඩියාව",
      tier_2_price: "70% දක්වා ලාභදායී",
      tier_2_note: "අලුත් ECU මිලට සාපේක්ෂව",
      t2_f1: "නියම OEM IC සහ MOSFET කොටස් යෙදීම",
      t2_f2: "Ultrasonic පිරිසිදු කිරීම සහ PCB පිළිසකර කිරීම",
      t2_f3: "Engine Load සහ Heat-Soak පරීක්ෂාව",
      t2_f4: "මාස 12ක විද්‍යාගාර වගකීම් සහතිකය",
      tier_2_btn: "මිල ගණන් ලබාගන්න",
      tier_3_tag: "පැකේජය 03",
      tier_3_name: "ECU Programming, Cloning සහ Coding",
      tier_3_price: "Plug & Play",
      tier_3_note: "software flashing සහ donor ECU සඳහා",
      t3_f1: "1:1 EEPROM, D-Flash සහ P-Flash පිටපත් කිරීම",
      t3_f2: "ECU / TCU Re-flashing සහ OEM යාවත්කාලීන කිරීම්",
      t3_f3: "VIN, Immobilizer සහ Injector Coding",
      t3_f4: "Performance සහ DPF/EGR Programming සේවා",
      tier_3_btn: "Programming වෙන්කරන්න",
      cases_tag: "මෑතකදී විසඳූ දෝෂ",
      cases_title: "අපගේ විද්‍යාගාරයේදී සාර්ථකව අලුත්වැඩියා කළ ECU",
      case_1_t: "ජලයෙන් හානි වූ සහ 5V Rail බිඳවැටීම",
      case_1_d:
        "විඛාදනය වූ PCB මාර්ග පිළිසකර කර, පිළිස්සුණු Power IC එක මාරු කර ජල ආරක්ෂිතව සීල් කරන ලදී. අලුත් ECU + Key Set වියදම ඉතිරි විය.",
      case_2_t: "ගියර් නොවැටීම සහ U0101 දෝෂය",
      case_2_d:
        "Mechatronic TCU ඇතුළත කැඩී තිබූ bond wires සහ වෝල්ටීයතා දෝෂය නිවැරදි කර සියලුම solenoid නාලිකා බෙන්ච් පරීක්ෂාවෙන් තහවුරු කරන ලදී.",
      case_3_t: "DCT Actuator Driver සහ BMS ක්‍රමාංකනය",
      case_3_d:
        "පිළිස්සුණු Actuator driver IC එක මාරු කර Hybrid බැටරි සහ Clutch පාලන දත්ත නිවැරදිව සැකසීම සිදුකරන ලදී.",
      faq_tag: "නිතර අසන ප්‍රශ්න",
      faq_title: "ECU එක එවීමට පෙර දැනගත යුතු දේ",
      faq_1_q: "සම්පූර්ණ වාහනයම ගෙන ආ යුතුද, නැතිනම් ECU එක පමණක් එවන්න පුළුවන්ද?",
      faq_1_a:
        "බොහෝ විට ECU එක පමණක් ගලවා කුරියර් මගින් අප වෙත එවිය හැක. අපගේ Bench Rig මගින් සියලු සංඥා ලබාදී පරීක්ෂා කළ හැක. Immobilizer හෝ Wiring දෝෂ සඳහා වාහනය රැගෙන ඒම වඩාත් සුදුසුය.",
      faq_2_q: "අලුත්වැඩියාවෙන් පසු මගේ පැරණි යතුරු සහ Immobilizer වැඩ කරයිද?",
      faq_2_a:
        "ඔව්. අපි ඔබගේ මුල් EEPROM/Flash දත්ත ආරක්ෂා කරන බැවින් අලුත්වැඩියා කළ හෝ Clone කළ ECU එක සවිකළ සැණින් පැරණි යතුරෙන්ම ස්ටාර්ට් වේ.",
      faq_3_q: "ECU එක අලුත්වැඩියා කළ නොහැකි තරමටම පිළිස්සී ඇත්නම්?",
      faq_3_a:
        "පුවරුව සම්පූර්ණයෙන්ම විනාශ වී ඇත්නම්, එහි ඉතිරිව ඇති මතක දත්ත ලබාගෙන වෙනත් හොඳ තත්ත්වයේ Used ECU එකකට Clone කර Plug-and-Play ලෙස සකසා දිය හැක.",
      faq_4_q: "නැවත ECU එක පිළිස්සීම වළක්වා ගන්නේ කෙසේද?",
      faq_4_a:
        "ECU එක සවිකිරීමට පෙර බාහිර Coils, Injectors, Alternator සහ Wiring Harness පරීක්ෂා කිරීම අනිවාර්ය වේ. කුමන බාහිර පරිපථය නිසා දෝෂය ඇතිවීද යන්න අපගේ වාර්තාවේ සඳහන් කෙරේ.",
      cnt_tag: "සම්බන්ධ වන්න",
      cnt_title: "Bench පරීක්ෂාවක් හෝ ඇස්තමේන්තුවක් ලබාගන්න",
      cnt_desc:
        "ඔබගේ වාහන වර්ගය, ECU Part Number එක සහ දෝෂ විස්තර පහතින් යොමු කරන්න. අපගේ ප්‍රධාන ඉංජිනේරුවරයා ඔබට ප්‍රතිචාර දක්වනු ඇත.",
      cnt_person_t: "ප්‍රධාන ECU විශේෂඥ සහ සම්බන්ධීකාරක",
      cnt_loc_t: "සේවා ප්‍රදේශය සහ භාරදීම",
      cnt_loc_d: "මාලදිවයින (Maldives — දිවයින පුරා බෝට්ටු/ගුවන් කුරියර් සේවා සහිතයි)",
      cnt_phone_t: "දුරකථන සහ WhatsApp අංකය",
      cnt_email_t: "සෘජු විද්‍යුත් තැපෑල (Email)",
      cnt_gar_t: "ගරාජ සහ Auto Electricians සඳහා",
      cnt_gar_d: "මාලදිවයිනේ හවුල්කාර ගරාජ සඳහා ප්‍රමුඛතා සේවාව.",
      frm_name: "ඔබේ නම / ගරාජයේ නම",
      frm_phone: "දුරකථන / WhatsApp අංකය",
      frm_vehicle: "වාහන වර්ගය, මාදිලිය සහ වර්ෂය",
      frm_ecu: "ECU Part අංකය (තිබේ නම්)",
      frm_notes: "දෝෂ කේත (Fault Codes) සහ රෝග ලක්ෂණ",
      frm_submit: "ඉල්ලීම යොමු කරන්න",
      foot_tag: "සුපිරි තත්ත්වයේ වාහන ECU අලුත්වැඩියාව, ECU Programming සහ Bench පරීක්ෂාව.",
    },
  };

  // Diagnostic database (bilingual)
  const faultDB = {
    misfire: {
      code: "FAULT // IGN-INJ DRIVER",
      statusEn: "96% REPAIRABLE",
      statusSi: "96% අලුත්වැඩියා කළ හැක",
      titleEn: "Injector / Ignition Coil MOSFET Failure",
      titleSi: "Injector / Ignition Coil Driver IC බිඳවැටීම",
      summaryEn:
        "A shorted coil pack or wiring harness fault commonly burns out the high-current MOSFET driver or pre-driver IC inside the ECU, leaving one or more cylinders dead even after replacing coils or plugs.",
      summarySi:
        "බාහිර Coil එකක් හෝ Wiring එකක් short වීම නිසා ECU ඇතුළත ඇති MOSFET driver IC එක පිළිස්සී යයි. එවිට අලුත් Coil/Plug දැමුවත් සිලින්ඩර ක්‍රියා නොකරයි.",
      compEn: "Driver MOSFETs, Gate Resistors & Flyback Diodes",
      compSi: "Driver MOSFETs සහ Pre-driver IC",
      methodEn: "Component Replacement + Oscilloscope Load Test",
      methodSi: "OEM IC මාරු කිරීම + Oscilloscope පරීක්ෂාව",
      timeEn: "Same Day (4–8 Hours)",
      timeSi: "එදිනම (පැය 4–8)",
    },
    no_comm: {
      code: "FAULT // U0100 • NO OBD COMM",
      statusEn: "92% REPAIRABLE",
      statusSi: "92% අලුත්වැඩියා කළ හැක",
      titleEn: "Power Rail / CAN-Bus Transceiver Failure",
      titleSi: "වෝල්ටීයතා පරිපථ හෝ CAN-Bus දෝෂය",
      summaryEn:
        "When diagnostic scanners fail to connect and the Check Engine Light (CEL) stays off with ignition ON, the 5V voltage regulator, main relay driver, or CAN transceiver IC on the ECU board has typically failed.",
      summarySi:
        "Scanner එක ECU එක හඳුනා නොගන්නා විට සහ Check Engine Light නොදැල්වෙන විට බොහෝවිට 5V Regulator IC එක හෝ CAN Transceiver චිපය දෝෂ සහිත වී ඇත.",
      compEn: "5V PMIC Regulator, CAN Transceiver, Reverse Diode",
      compSi: "5V Regulator IC, CAN චිපය, ආරක්ෂක Diode",
      methodEn: "Thermal Short Tracing + Power Rail Restoration",
      methodSi: "Thermal පරීක්ෂාව + Power Rail අලුත්වැඩියාව",
      timeEn: "24 Hours",
      timeSi: "පැය 24 ඇතුළත",
    },
    water: {
      code: "FAULT // LIQUID INGRESS",
      statusEn: "88% REPAIRABLE / CLONEABLE",
      statusSi: "88% අලුත්වැඩියා / Clone කළ හැක",
      titleEn: "Moisture Corrosion & Multi-Layer Trace Rot",
      titleSi: "ජලය කාන්දු වීම සහ PCB විඛාදනය",
      summaryEn:
        "Water inside the ECU casing rapidly oxidizes copper vias and BGA solder balls under power. Do NOT keep cranking the car—disconnect the battery and send the unit for ultrasonic cleaning and trace micro-jumpering.",
      summarySi:
        "ජලය ඇතුළු වී විදුලිය තිබියදී තබාගැනීමෙන් PCB පරිපථ මලකඩ කා දිරාපත් වේ. බැටරිය ගලවා වහාම Ultrasonic පිරිසිදු කිරීම සඳහා යොමු කරන්න.",
      compEn: "PCB Copper Vias, Pin Headers & BGA Pads",
      compSi: "PCB මාර්ග, Connector Pins සහ IC පාද",
      methodEn: "Ultrasonic Bath + Micro-Wire Trace Rebuild",
      methodSi: "Ultrasonic පිරිසිදු කිරීම + Micro-Jumper පෑස්සීම",
      timeEn: "24–48 Hours",
      timeSi: "පැය 24–48",
    },
    immo: {
      code: "FAULT // IMMO / P1600",
      statusEn: "98% SOLVABLE",
      statusSi: "98% විසඳිය හැක",
      titleEn: "Immobilizer Desync / Corrupted EEPROM",
      titleSi: "Immobilizer දත්ත අසමතුලිත වීම",
      summaryEn:
        "Weak battery jump-starts or voltage spikes can corrupt the rolling security code between the Engine ECU, Immobilizer box (CAS/EIS/IMMO), and key transponder, causing crank-no-start with a flashing key icon.",
      summarySi:
        "බැටරි බැසීමේදී හෝ Jump-Start කිරීමේදී ECU සහ යතුර අතර ආරක්ෂක දත්ත (EEPROM) විකෘති වීම නිසා වාහනය ස්ටාර්ට් වීම නතර වේ.",
      compEn: "Serial EEPROM / MPC D-Flash Security Sector",
      compSi: "EEPROM / D-Flash ආරක්ෂක මතක කොටස",
      methodEn: "EEPROM Checksum Repair & Module Re-Sync",
      methodSi: "දත්ත නිවැරදි කිරීම සහ Module Sync කිරීම",
      timeEn: "Same Day (3–6 Hours)",
      timeSi: "එදිනම (පැය 3–6)",
    },
    tcu: {
      code: "FAULT // TCU • LIMP MODE",
      statusEn: "94% REPAIRABLE",
      statusSi: "94% අලුත්වැඩියා කළ හැක",
      titleEn: "Gearbox TCU / Mechatronic Solenoid & Sensor Fault",
      titleSi: "ගියර් පෙට්ටි TCU / Mechatronic දෝෂය",
      summaryEn:
        "Common on DSG DQ200/DQ250, CVT, and 7G-Tronic units: internal bond wires crack from gearbox heat cycles or pressure sensor drivers fail, locking the transmission in neutral or 3rd gear.",
      summarySi:
        "DSG, CVT සහ 7G-Tronic ගියර් පෙට්ටිවල අධික රස්නය නිසා ඇතුළත කුඩා රැහැන් (Bond wires) හෝ Solenoid drivers බිඳී ගියර් වැටීම නතර වේ.",
      compEn: "Aluminum Bond Wires, Pressure IC, Solenoid MOSFETs",
      compSi: "Bond Wires, පීඩන සංවේදක IC, Solenoid Drivers",
      methodEn: "Heavy-Duty Wire Re-Bonding + Hydraulic Bench Test",
      methodSi: "නැවත Bond Wire පෑස්සීම + Bench පරීක්ෂාව",
      timeEn: "24 Hours",
      timeSi: "පැය 24",
    },
    p0606: {
      code: "FAULT // P0606 • CHECKSUM",
      statusEn: "90% REPAIRABLE / CLONEABLE",
      statusSi: "90% අලුත්වැඩියා / Clone කළ හැක",
      titleEn: "Internal ECU Processor / Memory Fault (P0606)",
      titleSi: "ECU අභ්‍යන්තර ප්‍රොසෙසර / මතක දෝෂය (P0606)",
      summaryEn:
        "Triggered when the ECU's secondary safety watchdog detects corrupted Flash/EEPROM data, unstable internal 3.3V/1.2V core voltage, or a failing MCU processor.",
      summarySi:
        "ECU ඇතුළත මතක දත්ත දෝෂ සහිත වූ විට හෝ ප්‍රොසෙසරයේ අභ්‍යන්තර වෝල්ටීයතාවය අස්ථාවර වූ විට P0606 දෝෂය පෙන්වයි.",
      compEn: "MCU Core Regulator, Flash Memory / Watchdog IC",
      compSi: "Core Voltage Regulator, Flash Memory / MCU",
      methodEn: "Core Power Repair or 1:1 Donor ECU Clone",
      methodSi: "Power IC අලුත්වැඩියාව හෝ Donor ECU Cloning",
      timeEn: "24–48 Hours",
      timeSi: "පැය 24–48",
    },
  };

  // Map specific DTC strings to fault keys + custom header badge
  function resolveDTC(rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) return null;

    if (code === "P0606" || code === "P0601" || code === "P0604" || code === "P0605") {
      return { key: "p0606", customCode: `DTC // ${code} INTERNAL ECU` };
    }
    if (code.startsWith("U0") || code === "P0685") {
      return { key: "no_comm", customCode: `DTC // ${code} BUS / POWER` };
    }
    if (
      code.startsWith("P020") ||
      code.startsWith("P035") ||
      code === "P0300" ||
      code === "P0301" ||
      code === "P0302"
    ) {
      return { key: "misfire", customCode: `DTC // ${code} DRIVER CIRCUIT` };
    }
    if (code === "P17BF" || code.startsWith("P07") || code.startsWith("P17") || code === "U0101") {
      return { key: "tcu", customCode: `DTC // ${code} TRANSMISSION TCU` };
    }
    if (code === "P1600" || code === "B2799" || code.startsWith("B1")) {
      return { key: "immo", customCode: `DTC // ${code} SECURITY / IMMO` };
    }
    // Generic fallback for other P06xx codes
    if (code.startsWith("P06")) {
      return { key: "p0606", customCode: `DTC // ${code} CONTROL MODULE` };
    }
    return { key: "no_comm", customCode: `DTC // ${code} BENCH SCAN NEEDED` };
  }

  function renderDiagnosis(key, overrideCode = null) {
    activeFaultKey = key;
    const item = faultDB[key] || faultDB.misfire;
    const isSi = currentLang === "si";

    document.getElementById("resCode").textContent = overrideCode || item.code;
    document.getElementById("resStatus").textContent = isSi ? item.statusSi : item.statusEn;
    document.getElementById("resTitle").textContent = isSi ? item.titleSi : item.titleEn;
    document.getElementById("resSummary").textContent = isSi ? item.summarySi : item.summaryEn;
    document.getElementById("resComponent").textContent = isSi ? item.compSi : item.compEn;
    document.getElementById("resMethod").textContent = isSi ? item.methodSi : item.methodEn;
    document.getElementById("resTime").textContent = isSi ? item.timeSi : item.timeEn;

    document.querySelectorAll(".diag-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.fault === key);
    });

    const waBtn = document.getElementById("whatsappFaultBtn");
    if (waBtn) {
      const codeLabel = overrideCode || item.code;
      const titleLabel = isSi ? item.titleSi : item.titleEn;
      const msg = encodeURIComponent(
        `Hi Dinesh, I checked an ECU fault on VoltCore ECU Lab Maldives:\n• ${codeLabel}\n• ${titleLabel}\nPlease let me know repair/programming estimate & turnaround.`
      );
      waBtn.href = `https://wa.me/9607512539?text=${msg}`;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "si" ? "si" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (i18n[lang] && i18n[lang][k]) {
        el.textContent = i18n[lang][k];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    renderDiagnosis(activeFaultKey);
  }

  // Language switcher listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Symptom chips
  document.querySelectorAll(".diag-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.getElementById("dtcInput").value = "";
      renderDiagnosis(chip.dataset.fault);
    });
  });

  // Quick DTC pills
  document.querySelectorAll(".code-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const code = pill.dataset.code;
      document.getElementById("dtcInput").value = code;
      const match = resolveDTC(code);
      if (match) renderDiagnosis(match.key, match.customCode);
    });
  });

  // DTC manual search
  const dtcInput = document.getElementById("dtcInput");
  const dtcSearchBtn = document.getElementById("dtcSearchBtn");
  function handleDtcSearch() {
    const match = resolveDTC(dtcInput.value);
    if (match) {
      renderDiagnosis(match.key, match.customCode);
    }
  }
  dtcSearchBtn.addEventListener("click", handleDtcSearch);
  dtcInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleDtcSearch();
    }
  });

  // Prefill Quote Form from diagnostic result
  function prefillFormFromDiag() {
    const code = document.getElementById("resCode").textContent;
    const title = document.getElementById("resTitle").textContent;
    const notesField = document.getElementById("faultNotes");
    notesField.value = `[Pre-Check: ${code}] ${title}\nVehicle symptoms: `;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("vehicleModel").focus(), 450);
  }

  document.getElementById("prefillQuoteBtn").addEventListener("click", prefillFormFromDiag);

  // Heavy machinery brand cards pre-fill contact form
  document.querySelectorAll(".mach-brand-card").forEach((card) => {
    card.addEventListener("click", () => {
      const brand = card.dataset.machine;
      const vehicleField = document.getElementById("vehicleModel");
      const notesField = document.getElementById("faultNotes");
      vehicleField.value = `${brand} `;
      notesField.value = `Machine / Controller Scanning & ECU Check for ${brand}:\n`;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => vehicleField.focus(), 450);
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  mobileToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Quote Form Handler
  const quoteForm = document.getElementById("quoteForm");
  const formFeedback = document.getElementById("formFeedback");
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ownerName").value.trim();
    const phone = document.getElementById("ownerPhone").value.trim();
    const vehicle = document.getElementById("vehicleModel").value.trim();
    const ecu = document.getElementById("ecuPartNo").value.trim() || "To be checked";
    const notes = document.getElementById("faultNotes").value.trim();

    formFeedback.className = "form-feedback success";
    formFeedback.textContent = "";

    const msgPara = document.createElement("p");
    msgPara.textContent =
      currentLang === "si"
        ? `ස්තූතියි ${name}! ඔබගේ ${vehicle} (ECU: ${ecu}) ඉල්ලීම සූදානම්. ක්ෂණික ප්‍රතිචාරයක් සඳහා දිනේෂ් මධුශංක වෙත WhatsApp හෝ Email මගින් යොමු කරන්න.`
        : `Thank you, ${name}! Your request for ${vehicle} (ECU: ${ecu}) is ready. Send it directly to Dinesh Madushanka via WhatsApp or Email below for a fast reply.`;

    const plainBody = `VoltCore ECU Lab Maldives — Request\nName: ${name}\nPhone: ${phone}\nVehicle: ${vehicle}\nECU Part No: ${ecu}\nDetails: ${notes}`;
    const waText = encodeURIComponent(plainBody);
    const mailSubject = encodeURIComponent(`ECU Repair / Programming Request — ${vehicle}`);
    const mailBody = encodeURIComponent(plainBody);

    const actionsWrap = document.createElement("div");
    actionsWrap.className = "feedback-actions";

    const waLink = document.createElement("a");
    waLink.href = `https://wa.me/9607512539?text=${waText}`;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLink.className = "wa-feedback-link";
    waLink.textContent =
      currentLang === "si"
        ? "WhatsApp (+960 751 2539) වෙත යවන්න →"
        : "WhatsApp Dinesh (+960 751 2539) →";

    const emailLink = document.createElement("a");
    emailLink.href = `mailto:mthdinesh@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    emailLink.className = "email-feedback-link";
    emailLink.textContent =
      currentLang === "si"
        ? "Email (mthdinesh@gmail.com) යවන්න →"
        : "Email (mthdinesh@gmail.com) →";

    actionsWrap.appendChild(waLink);
    actionsWrap.appendChild(emailLink);
    formFeedback.appendChild(msgPara);
    formFeedback.appendChild(actionsWrap);
    quoteForm.reset();
  });

  // Live subtle telemetry voltage tick
  const simVoltage = document.getElementById("simVoltage");
  const voltages = ["13.8 V", "13.9 V", "13.8 V", "13.7 V"];
  let vIdx = 0;
  setInterval(() => {
    vIdx = (vIdx + 1) % voltages.length;
    if (simVoltage) simVoltage.textContent = voltages[vIdx];
  }, 2400);

  // Set current year & initial diagnosis
  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());
  renderDiagnosis("misfire");
})();
