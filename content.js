/* Project data, in display order. */
window.PORTFOLIO = {
  "person": {
    "name": "Ashwath Sridhar",
    "shortName": "Ash",
    "role": "Electrical Engineering Student",
    "school": "Georgia Institute of Technology",
    "location": "Los Angeles, California",
    "graduation": "May 2029",
    "gpa": "4.0",
    "email": "ashwathsridhar7@gmail.com",
    "linkedin": "https://www.linkedin.com/in/ashwath-sridhar1/",
    "resume": "Ashwath_Sridhar_Resume.pdf"
  },
  "projects": [
    {
      "id": "vco",
      "number": "01",
      "title": "Ring VCO and output buffer",
      "eyebrow": "Analog / mixed-signal",
      "category": "ic",
      "featured": true,
      "image": "vco-layout.webp",
      "period": "2026 · SiliconJackets",
      "tags": [
        "SKY130",
        "Cadence Virtuoso",
        "Analog IC",
        "Layout"
      ],
      "metric": "451.2–549.6 MHz",
      "metricLabel": "Simulated at the typical corner, 0–70 °C",
      "teaser": "I designed a five-stage oscillator and a six-stage buffer to drive a 1 pF load.",
      "challenge": "The oscillator had to stay between 450 and 550 MHz over temperature and use less than 50 µW. Driving a 1 pF load directly would have changed its behavior.",
      "approach": "I separated the load from the ring with six progressively larger inverters. When the frequency drifted during the temperature sweep, I lowered the control voltage and lengthened the current-source PMOS devices. I laid out both blocks in Cadence Virtuoso and checked the combined layout in Pegasus.",
      "outcome": "At the typical process corner, the ring ran at 451.2–549.6 MHz from 0 to 70 °C and consumed 37.6–47.5 µW in simulation. Process variation had a larger effect. At 27 °C, the fast and slow corners gave 704.8 and 314.9 MHz respectively. The layout passed DRC and matched the schematic.",
      "gallery": [
        {
          "image": "vco-layout.webp",
          "alt": "The full custom VCO and tapered-buffer layout in Cadence Virtuoso",
          "caption": "Full-custom layout: VCO at left, six-stage buffer at right"
        },
        {
          "image": "vco-schematics.webp",
          "alt": "Current-starved oscillator and buffer schematics",
          "caption": "Five-stage ring, six-stage buffer, and testbench schematics"
        },
        {
          "image": "vco-temp-graph.webp",
          "alt": "Cadence temperature sweep graph from 451.2 to 549.6 MHz",
          "caption": "Simulated frequency over 0–70 °C at the tt corner"
        },
        {
          "image": "vco-waveforms.webp",
          "alt": "Transient waveforms across three process corners and measured specifications",
          "caption": "Transient and verification results from the design review"
        },
        {
          "image": "vco-drc.webp",
          "alt": "Pegasus DRC report with zero violations",
          "caption": "Physical verification: zero DRC violations"
        },
        {
          "image": "vco-lvs.webp",
          "alt": "Layout versus schematic report showing a match",
          "caption": "LVS: extracted layout matches the schematic"
        }
      ],
      "specs": [
        [
          "Oscillation / 0–70 °C, tt",
          "451.2–549.6 MHz"
        ],
        [
          "Duty cycle",
          "51.01–51.66%"
        ],
        [
          "Rise time",
          "202.2–205.7 ps"
        ],
        [
          "Ring power",
          "37.6–47.5 µW"
        ],
        [
          "Top-level DRC / LVS",
          "0 violations / Match"
        ]
      ],
      "resource": {
        "url": "Ring_Oscillator_Final.pdf",
        "label": "View original VCO design-review slides (PDF)"
      },
      "ref": "U2",
      "lens": [
        "analog"
      ]
    },
    {
      "id": "amp9t",
      "number": "02",
      "title": "Nine-transistor amplifier",
      "eyebrow": "Analog IC design",
      "category": "analog",
      "image": "9t-schematic.webp",
      "period": "2026 · SiliconJackets",
      "tags": [
        "SKY130",
        "Cadence Virtuoso",
        "Cadence Pegasus",
        "OTA design"
      ],
      "metric": "35.3–35.8 dB",
      "metricLabel": "Simulated DC gain at the typical corner",
      "ref": "U6",
      "lens": [
        "analog"
      ],
      "teaser": "A teammate and I designed a three-current-mirror OTA, then traced an input range limit to the PMOS loads.",
      "specs": [
        [
          "Conditions",
          "tt corner, 0 to 70 °C, VDD 1.8 V, 1 pF load"
        ],
        [
          "DC gain",
          "35.3 to 35.8 dB (spec 35 dB or more)"
        ],
        [
          "3 dB bandwidth",
          "567 to 613 kHz (spec 200 kHz or more)"
        ],
        [
          "Phase margin",
          "69.8° to 70.2° (spec 60° or more)"
        ],
        [
          "Slew rate (rise)",
          "16.9 to 17.4 V/µs (spec 15 V/µs or more)"
        ],
        [
          "Input range",
          "0.672 to 1.517 V worst case (revised spec 0.7 to 1.5 V)"
        ],
        [
          "Output swing",
          "89 to 109 mV low, 1.674 to 1.691 V high (spec 0.15 to 1.65 V)"
        ],
        [
          "Power",
          "45.8 to 47.7 µW (spec 100 µW or less)"
        ]
      ],
      "challenge": "Our amplifier had to drive 1 pF from a 1.8 V supply. We needed at least 35 dB of gain and 60° of phase margin while keeping power below 100 µW.",
      "approach": "I sized the input pair, mirrors and loads for a 5.2 µA tail current, then simulated the amplifier across slow, typical and fast process corners from 0 to 70 °C. The PMOS load voltage limited the upper input range. Resizing recovered only 10–35 mV and reduced the margin on other specifications.",
      "outcome": "At 70 °C, we had just 0.34 dB of gain to spare. We revised the upper input target from 1.6 V to 1.5 V and documented the tradeoff. The simulated input range was 0.672–1.517 V across corners. The layout passed DRC and LVS.",
      "gallery": [
        {
          "image": "9t-schematic.webp",
          "alt": "Final schematic of the 9-transistor differential amplifier with device sizes",
          "caption": "Final schematic: input pair M1 and M2, PMOS mirror M3 to M6, NMOS mirror M7 and M8, tail source Mb"
        },
        {
          "image": "9t-bode.webp",
          "alt": "Gain and phase plots across process corners and temperature",
          "caption": "Gain and phase, all corners"
        },
        {
          "image": "9t-transient.webp",
          "alt": "Output step response for all corners overlaid",
          "caption": "Step response for slew rate, all corners overlaid"
        },
        {
          "image": "9t-swing.webp",
          "alt": "Open-loop transfer curve and output transistor margins",
          "caption": "Open-loop transfer curve and M6, M8 margins, all corners"
        },
        {
          "image": "9t-layout.webp",
          "alt": "Layout of the 9-transistor differential amplifier",
          "caption": "Layout of the amplifier"
        },
        {
          "image": "9t-drc.webp",
          "alt": "Pegasus DRC summary showing zero results from 429 rule checks",
          "caption": "DRC: 429 rule checks, 0 results"
        },
        {
          "image": "9t-lvs.webp",
          "alt": "LVS report showing a clean comparison and match",
          "caption": "LVS: clean, comparison matched"
        }
      ],
      "resource": {
        "label": "Full design review (PDF)",
        "url": "9T_Differential_Amplifier_Design_Review.pdf"
      }
    },
    {
      "id": "pedalbox",
      "number": "03",
      "title": "Formula SAE brake sensor board",
      "eyebrow": "PCB design / analog signal conditioning",
      "category": "analog",
      "period": "2026 · HyTech Racing",
      "tags": [
        "Altium Designer",
        "INA823",
        "Analog front end"
      ],
      "metric": "≈400×",
      "metricLabel": "Designed voltage gain",
      "ref": "U8",
      "lens": [
        "analog",
        "pcb"
      ],
      "teaser": "I led the schematic and layout for a board that reads brake force from a 1–8 mV load cell.",
      "specs": [
        [
          "Input signal",
          "Brake load cell, about 1 to 8 mV differential"
        ],
        [
          "Amplifier",
          "INA823 instrumentation amplifier, about 400× gain with low-pass filtering"
        ],
        [
          "Output",
          "Scaled toward 0 to 3.3 V for the vehicle controller"
        ],
        [
          "Supply",
          "Dedicated 3.3 V LDO, also exciting the load cell"
        ],
        [
          "Reference",
          "OPA991 unity-gain buffer"
        ],
        [
          "Status",
          "First revision: schematic and layout complete"
        ]
      ],
      "challenge": "The brake load cell produces just 1–8 mV. I wanted to amplify that signal under the pedal box, before it traveled down the wiring harness to the vehicle controller.",
      "approach": "I used an INA823 instrumentation amplifier with low-pass filtering and an OPA991 reference buffer. With 5 V excitation, the bridge sat at about 2.5 V common mode, too high for the amplifier on its 3.3 V supply. Powering both from the regulated 3.3 V rail brought that down to about 1.65 V.",
      "outcome": "I completed the first schematic and PCB layout in Altium. The board also carries the two accelerator position signals and the brake overtravel switch connections."
    },
    {
      "id": "automation",
      "number": "04",
      "title": "Oscilloscope automation",
      "eyebrow": "Test engineering / Python",
      "category": "testing",
      "featured": false,
      "period": "Summer 2026 · huMannity Medtec",
      "tags": [
        "Python",
        "Oscilloscope",
        "GUI",
        "Hardware Test"
      ],
      "metric": "8 hr → <3 min",
      "metricLabel": "full characterization sweep",
      "teaser": "I wrote a Python GUI to run a 126-point sweep across 18 operating configurations.",
      "challenge": "Each change to the circuit meant repeating 126 measurements by hand. One pass through all 18 configurations took about a full workday.",
      "approach": "I wrote a Python script to sequence the test conditions and capture the oscilloscope readings. I added a GUI so the sweep could run without stepping through the scope controls by hand.",
      "outcome": "The full sweep took less than three minutes. That made it practical to rerun the entire test after a design change.",
      "ref": "U3",
      "lens": [
        "test"
      ]
    },
    {
      "id": "pcb",
      "number": "05",
      "title": "USB-C LED keychain",
      "eyebrow": "PCB design / prototyping",
      "category": "embedded",
      "featured": true,
      "period": "2026 · HyTech Racing",
      "tags": [
        "Altium Designer",
        "LM555",
        "PCB Layout",
        "Soldering"
      ],
      "metric": "2 layers",
      "metricLabel": "DRC-clean, hardware-verified PCB",
      "teaser": "I laid out, soldered and tested a two-layer board that flashes six LEDs in the HyTech logo.",
      "challenge": "Fit a USB-C connector, a timer and six LEDs on a board shaped like the HyTech logo. The LEDs needed to flash between 2 and 5 Hz with a duty cycle near 53%.",
      "approach": "I built the LM555 symbol and footprint from its datasheet, then set the timer up in astable mode. With 13 kΩ, 100 kΩ and 2.2 µF, the calculated flash rate is 3.1 Hz at about 53% duty cycle. I routed traces under components to keep the board compact.",
      "outcome": "The board passed design rule checks. I assembled it by hand and verified the flashing pattern under USB-C power.",
      "video": {
        "src": "keychain-demo.mp4",
        "poster": "keychain-demo-last.jpg",
        "caption": "Short original video of the physical keychain board"
      },
      "gallery": [
        {
          "image": "keychain-3d-render.webp",
          "alt": "My Altium 3D rendering of the keychain PCB",
          "caption": "3D PCB model and custom HyTech-inspired board outline"
        },
        {
          "image": "keychain-assembled.webp",
          "alt": "Photo of the assembled HyTech Racing keychain PCB with USB-C connector, LM555 timer, and surface mount parts",
          "caption": "Assembled keychain PCB — original project photo"
        },
        {
          "image": "keychain-timer-schematic.webp",
          "alt": "LM555 timer schematic with R1 100 kΩ, R2 13 kΩ and C2 2.2 µF",
          "caption": "LM555 astable oscillator schematic"
        },
        {
          "image": "keychain-usbc-led-schematic.webp",
          "alt": "USB-C input and six-LED output schematic",
          "caption": "USB-C power input and LED output circuitry"
        },
        {
          "image": "keychain-pcb-top.webp",
          "alt": "Top-layer routing of the keychain board in Altium",
          "caption": "Top copper routing and ground plane"
        },
        {
          "image": "keychain-pcb-bottom.webp",
          "alt": "Bottom-layer copper view in Altium",
          "caption": "Bottom copper routing and ground plane"
        }
      ],
      "ref": "U7",
      "lens": [
        "pcb"
      ]
    },
    {
      "id": "switching",
      "number": "06",
      "title": "H-bridge validation",
      "eyebrow": "Circuit design / debug",
      "category": "testing",
      "featured": true,
      "period": "Summer 2026 · huMannity Medtec",
      "tags": [
        "H-Bridge",
        "Oscilloscope",
        "Circuit Debugging",
        "Validation"
      ],
      "metric": "98%",
      "metricLabel": "timing accuracy",
      "teaser": "I tracked a pulse timing mismatch back to a schematic error and characterized current spikes down to 40 ns.",
      "challenge": "The pulses from an H-bridge didn’t match the expected timing and polarity. I needed to tell whether the mismatch came from the circuit or the measurement setup.",
      "approach": "I checked the scope setup and compared the measured pulses at successive points along the switching path against the schematic. That exposed a design error, which I corrected before repeating the test.",
      "outcome": "The correction went into the official design. The circuit achieved 98% timing accuracy, and I measured current spikes as short as 40 ns.",
      "ref": "Q1",
      "lens": [
        "analog",
        "test"
      ]
    },
    {
      "id": "ecg",
      "number": "07",
      "title": "ECG signal acquisition",
      "eyebrow": "Analog circuits / biomedical electronics",
      "category": "testing",
      "featured": false,
      "period": "Summer 2026 · huMannity Medtec",
      "tags": [
        "ECG",
        "Analog Front End",
        "Amplifier Gain",
        "Hardware Debugging"
      ],
      "metric": "0.5 mV",
      "metricLabel": "reliable detection threshold",
      "teaser": "I adjusted the amplifier gain on an ECG board that was missing low-amplitude R-waves.",
      "challenge": "The board detected larger R-waves reliably but missed smaller ones.",
      "approach": "I compared the input and output at each stage, narrowed the issue to the amplifier, and retested at a higher gain with low-amplitude inputs.",
      "outcome": "The board reliably detected R-waves down to about 0.5 mV.",
      "ref": "R1",
      "lens": [
        "analog",
        "test"
      ]
    },
    {
      "id": "mcu",
      "number": "08",
      "title": "Power management IC validation",
      "eyebrow": "Embedded firmware / validation",
      "category": "embedded",
      "featured": false,
      "period": "Summer 2026 · huMannity Medtec",
      "tags": [
        "Simplicity Studio",
        "C",
        "I²C",
        "Validation"
      ],
      "metric": "99.75%",
      "metricLabel": "measurement accuracy",
      "teaser": "I wrote microcontroller firmware to check battery voltage readings over I²C at 1.8 V logic.",
      "challenge": "A lower-power design needed reliable communication between a microcontroller and a power management IC at 1.8 V logic.",
      "approach": "I wrote C firmware in Simplicity Studio to poll the IC over I²C three times per second and compare its readings with the expected battery voltage from 3.5 to 4.2 V.",
      "outcome": "Across 3,600 samples, the readings reached 99.75% measurement accuracy.",
      "ref": "U4",
      "lens": [
        "embedded",
        "test"
      ]
    },
    {
      "id": "firmware",
      "number": "09",
      "title": "Temperature sensor firmware",
      "eyebrow": "Embedded systems",
      "category": "embedded",
      "featured": false,
      "period": "2026 · HyTech Racing",
      "tags": [
        "C++",
        "Arduino",
        "BME280",
        "I²C / SPI"
      ],
      "metric": "I²C + SPI",
      "metricLabel": "communication interfaces",
      "teaser": "I wrote C++ firmware that reads a BME280 over I²C or SPI and uses the temperature to control LEDs.",
      "challenge": "Read the same sensor over two different buses without duplicating the LED control logic.",
      "approach": "I separated the BME280 interface from the temperature logic on an Arduino Uno and set up automated build checks in GitHub.",
      "outcome": "The same temperature-based LED control works with either I²C or SPI.",
      "ref": "U5",
      "lens": [
        "embedded"
      ]
    }
  ]
};
