/* Portfolio content. Each project: title, period, tags, metric, text sections, gallery, ref (part label) and lens (filter tags). Order here is the order on the page. */
window.PORTFOLIO = {
  "person": {
    "name": "Ashwath Sridhar",
    "shortName": "Ash",
    "role": "Electrical Engineering Student",
    "school": "Georgia Institute of Technology",
    "location": "Los Angeles, California",
    "graduation": "December 2028",
    "gpa": "4.0",
    "email": "ashwathsridhar7@gmail.com",
    "linkedin": "https://www.linkedin.com/in/ashwath-sridhar1/",
    "resume": "Ashwath_Sridhar_Resume.pdf"
  },
  "filters": [
    {
      "id": "all",
      "label": "All work"
    },
    {
      "id": "ic",
      "label": "IC design"
    },
    {
      "id": "embedded",
      "label": "PCB + embedded"
    },
    {
      "id": "testing",
      "label": "Test + automation"
    }
  ],
  "projects": [
    {
      "id": "vco",
      "number": "01",
      "title": "Ring VCO + Six-Stage Output Buffer",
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
      "metricLabel": "tt corner, 0–70°C",
      "teaser": "Designed a current-starved ring VCO and six-stage tapered output buffer, then verified the full custom layout with clean DRC and LVS.",
      "challenge": "The project goal was to design a current-starved ring VCO that met a 450–550 MHz target while staying under the power constraint, and then make that signal usable at the system level through a six-stage output buffer that could drive a 1 pF load.",
      "approach": "I sized and simulated a five-stage oscillator, built a current-mirror bias network, and iterated on the bias point after seeing frequency drift during temperature sweeps. I then connected the oscillator to a tapered six-stage output buffer with progressively stronger inverters. On the layout side, I implemented both blocks in Cadence Virtuoso, working through fingered devices, routing, body ties, guard rings, and physical verification until the complete design was DRC-clean and LVS matched.",
      "outcome": "At the tt process corner, the design covered 451.2–549.6 MHz over 0–70 °C and met the stated specification. The review also showed a 51.01–51.66% duty cycle, 202.2–205.7 ps rise time, and 37.6–47.5 µW of ring-only power. Separate process-corner checks at 27 °C measured about 704.8 MHz at ff and 314.9 MHz at ss. The combined VCO and output-buffer layout passed DRC with zero violations and achieved a clean LVS match.",
      "takeaway": "This project showed me that analog design does not stop at the schematic. Device sizing, biasing, simulation, physical layout, and verification all affect the final behavior, and the buffer is just as important as the oscillator when you want a usable output.",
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
      "number": "08",
      "title": "9T Differential Amplifier in SKY130",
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
      "metric": "7 of 7",
      "metricLabel": "specs met, one revised (input range)",
      "ref": "U6",
      "lens": [
        "analog"
      ],
      "teaser": "Designed and verified a 9-transistor differential amplifier in SKY130 with a teammate, simulated across 0 to 70 °C and ss to ff corners, with a DRC- and LVS-clean layout.",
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
      "challenge": "With a teammate, I designed a 9-transistor differential amplifier for SiliconJackets’ amplifier IP library in SKY130. The targets at VDD = 1.8 V and a 1 pF load, across 0 to 70 °C and slow to fast process corners, were DC gain of 35 dB or more, 3 dB bandwidth of 200 kHz or more, phase margin of 60° or more, slew rate of 15 V/µs or more, input range of 0.7 to 1.6 V, output swing of 0.15 to 1.65 V, and power of 100 µW or less.",
      "approach": "I started with hand analysis from the team’s device parameter table and standard OTA formulas, then sized the input pair, PMOS mirror and diode loads, NMOS mirror, and tail source for a 5.2 µA tail current set by an ideal bias source. I then simulated every spec across temperature and the ss, tt, and ff corners, and checked the layout with DRC and LVS.",
      "outcome": "The input range was the hard spec. Its top edge fell 79 mV short of 1.6 V at 0 °C and 41 mV short at 27 °C, because it follows the gate-source voltage of the PMOS loads (about 0.93 V). Each sizing change I tried gained only 10 to 35 mV and cost gain, phase margin, or mirror ratio, and gain had just 0.34 dB of margin at 70 °C, so we revised the spec to 0.7 to 1.5 V. The measured range is 0.672 to 1.517 V across all corners, 17 mV inside the revised limit, and every other spec passes. All specs also pass at the ss and ff corners, and the layout is DRC and LVS clean.",
      "takeaway": "The input range was limited by a single device voltage, so no amount of resizing could recover it without giving up gain or phase margin. Tracing the limit to that device, and backing a spec revision with measured data, was a better engineering decision than forcing a sizing that broke other specs.",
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
      "number": "09",
      "title": "Formula SAE Pedal Box PCB",
      "eyebrow": "PCB design / analog signal conditioning",
      "category": "analog",
      "period": "2026 · HyTech Racing",
      "tags": [
        "Altium Designer",
        "INA823",
        "Instrumentation amplifier",
        "Analog signal conditioning"
      ],
      "metric": "≈400×",
      "metricLabel": "gain on a 1 to 8 mV load-cell signal",
      "ref": "U8",
      "lens": [
        "analog",
        "pcb"
      ],
      "teaser": "Led the schematic and PCB layout of a pedal-box board that amplifies a millivolt load-cell signal for the car’s controller.",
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
      "challenge": "HyTech Racing’s Formula SAE electric car is moving from brake-position sensing to load-cell brake-force measurement, which gives the driver better control of braking force. I led the electrical design and PCB layout of the pedal-box board that supports it. The load cell’s differential output is only about 1 to 8 mV, so the board had to amplify it into a usable analog signal for the vehicle’s central controller. Doing that beneath the pedal box keeps the small signal from picking up noise on the wiring harness.",
      "approach": "I designed the schematic and layout in Altium Designer. An INA823 instrumentation amplifier with about 400× gain and low-pass filtering scales the signal toward a 0 to 3.3 V output range. A dedicated 3.3 V LDO powers the amplifier and the Wheatstone-bridge load cell for a stable, low-noise supply, and an OPA991 unity-gain buffer provides a low-impedance reference voltage. Molex connectors carry the load-cell signals, the redundant accelerator pedal position sensor (APPS) signals, and the brake overtravel switch (BOTS) connections, and the component placement and routing protect the sensitive analog section inside the compact pedal-box assembly.",
      "outcome": "The main challenge was keeping the INA823 inside its input common-mode and output-voltage limits. A 5 V load-cell excitation produced about 2.5 V of common-mode voltage, beyond the allowed range with the amplifier on a 3.3 V supply. I moved both the excitation and the amplifier to the regulated 3.3 V rail, which brings the nominal common-mode voltage to about 1.65 V, and added the buffered reference for stability. I completed the schematic and layout for the first revision of the board, which gives the brake load cell a compact analog interface to the vehicle controller and integrates the other required pedal-box signals.",
      "takeaway": "For a millivolt-level sensor, supply and common-mode headroom matter as much as gain. Checking the amplifier’s limits against the excitation voltage is what drove the decision to power everything from one regulated 3.3 V rail."
    },
    {
      "id": "pcb",
      "number": "06",
      "title": "HyTech Flashing Keychain PCB",
      "eyebrow": "PCB design / prototyping",
      "category": "embedded",
      "featured": true,
      "image": "keychain-3d-render.webp",
      "period": "2026 · HyTech Racing",
      "tags": [
        "Altium Designer",
        "LM555",
        "PCB Layout",
        "Soldering"
      ],
      "metric": "2 layers",
      "metricLabel": "DRC-clean, hardware-verified PCB",
      "teaser": "Designed, routed, and validated a USB-C powered LED oscillator board, including custom component library work.",
      "challenge": "Develop a USB-C-powered keychain that adapts HyTech Racing’s Ready-to-Move light concept: a flashing indicator driven by an LM555 timer, with six 0603 LEDs arranged as part of the team logo. The HyTech training module called for a 2 to 5 Hz flash rate and a 53% duty cycle, and the exercise emphasized real electronics constraints and manufacturable layout. I started in mid-September, finished the PCB design in October, and soldered the board at the end of October.",
      "approach": "I created the LM555 schematic symbol and footprint using the part datasheet, designed the USB-C power and LED-output sections, and configured the timer in astable mode. With a 13 kΩ timing resistor, 100 kΩ timing resistor, and 2.2 µF capacitor, the ideal calculation predicts roughly 3.1 Hz with about a 53% high-time duty cycle. I laid out the custom logo-shaped two-layer board in Altium and verified the fabricated design through hardware testing. The main roadblock was keeping the traces short and clean on such a compact board, which I solved by routing some traces underneath and through components.",
      "outcome": "The final PCB was DRC-clean and hardware-verified. The most useful part of the process was learning to connect datasheet details to the physical design decisions that determine whether a board can actually be assembled and operated.",
      "takeaway": "A schematic is only one representation of a product. Library accuracy, footprint orientation, connector details, manufacturing rules, and board-level validation are just as important as the circuit concept.",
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
      "id": "automation",
      "number": "04",
      "title": "Oscilloscope Automation",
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
      "teaser": "Built a Python-controlled measurement workflow that turned an eight-hour manual process into a repeatable automated sweep.",
      "challenge": "A characterization procedure involved 126 measurement points across 18 operating configurations. Executing and recording the sweep by hand took roughly eight hours, making repeated testing slow and vulnerable to manual inconsistencies.",
      "approach": "During my internship, I wrote a custom Python script and GUI to automate the oscilloscope characterization process. The workflow sequenced operating conditions, captured measurements, and reduced the repetitive manual steps that had previously required constant operator involvement.",
      "outcome": "The complete characterization sweep dropped from about eight hours to under three minutes. That freed engineering time for comparing revisions, troubleshooting hardware, and analyzing results rather than repeatedly driving the same instrument controls by hand.",
      "takeaway": "Automation is most useful when another engineer can trust it. I want the tools I build to be fast, but also clear enough that someone else can understand and reuse them.",
      "ref": "U3",
      "lens": [
        "test"
      ]
    },
    {
      "id": "switching",
      "number": "02",
      "title": "Switching & Signal Validation",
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
      "metric": ">98%",
      "metricLabel": "timing accuracy",
      "teaser": "Traced unexpected H-bridge pulse behavior to a schematic error, corrected the design, and verified greater than 98% timing accuracy with oscilloscope measurements.",
      "challenge": "During my medical-device engineering internship, I helped validate an H-bridge switching circuit responsible for producing pulses with the intended timing and polarity. Part of the measured waveform did not agree with what the schematic predicted. The key challenge was to distinguish a real circuit problem from a test setup or measurement error, identify its cause, and establish a repeatable way to verify the correction.",
      "approach": "I measured the switching waveforms on an oscilloscope and compared their timing and polarity against the expected behavior at specific points in the circuit. When the signals diverged, I checked the instrument setup and traced the switching path back through the schematic rather than assuming a faulty component. That systematic comparison exposed an error in the schematic. After the design was corrected, I repeated the validation procedure and characterized fast current transients. The associated 126-point, 18-configuration characterization procedure also motivated a separate Python oscilloscope automation project, documented in the next case study.",
      "outcome": "After the schematic correction, the switching circuit achieved greater than 98% timing accuracy. I also characterized current spikes on timescales down to approximately 40 ns. The result provided evidence that the corrected switching behavior matched the design intent and that the validation method could capture short transients rather than overlooking them.",
      "takeaway": "This work taught me to use measurements to eliminate possibilities instead of changing things randomly. A waveform mismatch is a clue: understanding the expected circuit behavior, measurement setup, and signal path is what turns that clue into a verified design improvement.",
      "ref": "Q1",
      "lens": [
        "analog",
        "test"
      ]
    },
    {
      "id": "ecg",
      "number": "05",
      "title": "ECG Signal-Chain Debugging",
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
      "teaser": "Debugged an ECG acquisition signal chain that missed lower-amplitude R-waves and improved detection by optimizing amplifier gain.",
      "challenge": "During my medical-device internship, an ECG signal-acquisition board could detect larger cardiac signals but became unreliable when R-wave amplitudes dropped. I needed to determine whether the failure came from the source signal, the acquisition circuitry, or the gain configuration, without blindly replacing components or over-amplifying the input.",
      "approach": "I began with the expected ECG input and compared it to the board’s actual output, tracing the signal through the acquisition chain. That let me narrow the problem to the amplification stage instead of assuming a defective part. I determined that the existing amplifier gain was not appropriate for the lower-amplitude signals. I adjusted and tested the gain, checking that increased sensitivity did not make the resulting signal unusable.",
      "outcome": "After the gain adjustment, the acquisition system reliably detected ECG signals with amplitudes down to approximately 0.5 mV. This was a signal-chain configuration issue rather than simply a broken component, and the investigation provided a repeatable way to evaluate lower-amplitude detection.",
      "takeaway": "Analog debugging requires understanding the complete signal path. An operating point or gain structure can be wrong for the required input range even when every individual component appears to work.",
      "ref": "R1",
      "lens": [
        "analog",
        "test"
      ]
    },
    {
      "id": "mcu",
      "number": "03",
      "title": "MCU Firmware for PMIC Validation",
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
      "teaser": "Programmed embedded MCU firmware to validate PMIC communication and measurement accuracy across a battery-voltage range.",
      "challenge": "To support a lower-power design, I needed to verify that a microcontroller could communicate reliably with a power management IC at 1.8 V logic while polling at 3 Hz and reporting accurate measurements across the expected battery range.",
      "approach": "I programmed embedded MCU firmware in Simplicity Studio IDE and used it to validate I²C communication with the PMIC. The test setup checked operation at 1.8 V logic with 3 Hz polling and compared reported measurements against expected values over a 3.5–4.2 V span.",
      "outcome": "The validation confirmed 99.75% measurement accuracy across 3,600 samples spanning the 3.5–4.2 V range. That result gave confidence that the lower-power design approach was still providing dependable PMIC communication and usable measurement quality.",
      "takeaway": "I like embedded work most when it directly supports hardware decisions. Firmware can be a practical way to verify whether an electrical design choice will hold up in a real system.",
      "ref": "U4",
      "lens": [
        "embedded"
      ]
    },
    {
      "id": "firmware",
      "number": "07",
      "title": "Sensor Interface Firmware",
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
      "teaser": "Developed modular C++ firmware that reads a sensor and controls LEDs based on temperature.",
      "challenge": "Embedded systems require software that can communicate predictably with physical devices. The goal was to connect a BME280 environmental sensor to an Arduino Uno, handle interface communication, and use the temperature reading to control an LED output.",
      "approach": "I wrote modular C++ firmware with a hardware abstraction structure, implemented I²C and SPI communication paths, and connected sensor readings to temperature-dependent LED control. I also used GitHub continuous integration to verify builds, reinforcing the value of source control and automated checks even for relatively small hardware projects.",
      "outcome": "The project demonstrated an end-to-end embedded workflow, from peripheral communication to application logic and build verification. It gave me practice organizing firmware so low-level interactions and higher-level decisions remain understandable.",
      "takeaway": "I want to continue developing embedded skills that complement my circuit background. Understanding the electrical interface and the firmware using it helps me reason about the system as a whole.",
      "ref": "U5",
      "lens": [
        "embedded"
      ]
    }
  ]
};
