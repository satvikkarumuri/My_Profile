/**
 * Portfolio Data Source
 * ---------------------
 * Edit this file to add or update projects, featured highlights, experience, skills, or photos.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Satvik Karumuri",
    siteTitle: "Engineering Portfolio",
    initials: "SK",
    university: "University of Illinois at Urbana-Champaign",
    degree: "B.S. Engineering Mechanics",
    gpa: "3.84 / 4.00 · Dean's List",
    graduation: "Dec 2028",
    location: "Naperville, IL",
    focus: "Structures, CAD & Robotics",
    availability: "Seeking 2027 Engineering Internships",
    email: "karumurisatvik@gmail.com",
    phone: "331-684-7011",
    linkedin: "https://www.linkedin.com/in/satvik-karumuri",
    github: "https://github.com/satvikkarumuri",
    resumePdf: "assets/Satvik_Karumuri_Resume.pdf",
    headshot: "assets/images/headshot.jpg",
    aboutMe: "Hi, I'm Satvik! I'm fascinated by new inventions and the process of turning ideas into real, functional systems. A big reason I'm drawn to engineering is the possibility of creating something that hasn't existed before. I build CAD models for fun, constantly sketching and iterating ideas just to understand how mechanisms work. Outside of engineering, some of my hobbies are playing guitar, going to the gym, and following Formula 1 (McLaren!). I'm driven by curiosity and the goal of inventing something meaningful — feel free to reach out for any opportunities!"
  },

  homeHighlights: [
    {
      slug: "eco-illini-rear-truss",
      title: "Eco Illini Supermileage — Rear Truss & Firewall",
      period: "Aug 2026 – Present · Urbana, IL",
      image: "assets/projects/eco26-cad-render.jpg",
      imageFit: "cover",
      overview: "Redesigned the rear chassis from a 17.93 lb steel frame into a 5.15 lb carbon fiber Nomex honeycomb firewall & tube truss assembly (~71% mass reduction) with Euler/Johnson buckling validation, bolt preload sizing, and ASME Y14.5 GD&T drawings."
    },
    {
      slug: "lensai-smart-glasses",
      title: "LensAI — CAD / Mechanical Design Intern",
      period: "Sep 2025 – Dec 2025 · Sunnyvale, CA",
      image: "assets/projects/lensai-logo.jpg",
      imageFit: "contain",
      overview: "Engineered smart glasses frame architecture in SolidWorks, packaging dual PCBs, batteries, and bone conduction transducers within ±0.1 mm tolerances, cutting frame mass by 14% across 12+ FDM iterations, and authoring BOM & assembly docs."
    }
  ],

  engineeringPhotos: [
    {
      src: "assets/images/nasa-engine-photo.jpg",
      alt: "Satvik beside a rocket propulsion engine display"
    },
    {
      src: "assets/projects/vex-senior-team.jpg",
      alt: "Senior year VEX Robotics World-qualifying team"
    },
    {
      src: "assets/projects/vex-state-team.jpg",
      alt: "VEX Robotics State Championship team"
    },
    {
      src: "assets/images/little-me-robotics.jpg",
      alt: "Early robotics competition build"
    }
  ],

  experiences: [
    {
      role: "Chassis & Structural Subsystems Lead",
      org: "Eco Illini Supermileage",
      period: "Aug 2025 – Present",
      location: "Urbana, IL",
      projectSlug: "eco-illini-rear-truss",
      bullets: [
        "Redesigned the 2026–2027 rear chassis into a flush carbon fiber Nomex honeycomb firewall and truss assembly, cutting subsystem weight from 17.934 lbs to 5.152 lbs (~71% reduction).",
        "Sized OD 0.86 in carbon trusses against Euler and Johnson buckling limits (18,980 N / 45,474 N critical loads) and Class 12.9 M5 clevis & baseplate bolts under 2x bump and cornering loads.",
        "Developed CAD models and 3D-printed physical prototypes for the steering rack, steering knuckle, and brake caliper mount (2025–2026).",
        "Drafted machine-ready drawings in Fusion 360 with ASME Y14.5 GD&T, reducing mill and lathe setup operations by 20%.",
        "Executed FEA on steering knuckle components under 490 N peak loads (2.5+ MOS) and led on-site mechanical troubleshooting during competition."
      ],
      tags: ["Fusion 360", "FEA", "ASME Y14.5 GD&T", "Buckling & Bolt Sizing", "Mill & Lathe"]
    },
    {
      role: "CAD / Mechanical Design Intern",
      org: "LensAI",
      period: "Sep 2025 – Dec 2025",
      location: "Sunnyvale, CA",
      projectSlug: "lensai-smart-glasses",
      bullets: [
        "Engineered smart glasses frame in SolidWorks, packaging 2 PCBs, dual batteries, bone conduction transducers, and wiring.",
        "Configured I/O apertures for USB-C, LEDs, and switches, reinforcing thin frame geometry to prevent structural deflection.",
        "Conducted 12+ FDM print iterations to refine ergonomics and assembly, cutting prototyping time and reducing mass by 14%.",
        "Designed components with strict ±0.1 mm tolerances to accommodate electronics and seamless snap-fit housing integration.",
        "Generated Bill of Materials and assembly documentation, streamlining the transition from prototyping to final integration."
      ],
      tags: ["SolidWorks", "FDM Prototyping", "±0.1 mm Tolerance", "BOM & Assembly Docs", "DFM/DFA"]
    },
    {
      role: "AI Development Intern",
      org: "FirstEigen",
      period: "May 2024 – Aug 2024",
      location: "Naperville, IL",
      projectSlug: null,
      bullets: [
        "Fine-tuned localized SLMs and a custom grammar-parsing pipeline, improving automated data extraction accuracy by 18%.",
        "Integrated OpenAI API into enterprise Python data workflows, automating parsing routines to cut processing latency.",
        "Delivered bi-weekly evaluations to CTO, guiding API endpoint architecture and feature rollouts based on model parsing limits."
      ],
      tags: ["Python", "SLM Fine-Tuning", "OpenAI API", "Grammar Parsing"]
    },
    {
      role: "Lead Designer / Team Coordinator",
      org: "VEX Robotics Competition",
      period: "Sep 2021 – Mar 2025",
      location: "Naperville, IL",
      projectSlug: "vex-robotics",
      bullets: [
        "Engineered a pneumatic clamping mechanism to securely lock mobile stakes during dynamic robot motion on the field.",
        "Designed a two-stage intake system utilizing flex wheels and custom laser-cut hooks to acquire and feed rings onto the stake.",
        "Led a 6-member team through mentorship and iterative design reviews, qualifying for the 2025 World Championships."
      ],
      tags: ["Fusion 360", "Pneumatics", "Laser-Cut Mechanisms", "Team Leadership"]
    }
  ],

  filterCategories: [
    "All",
    "Robotics & Mechatronics",
    "Structures & Analysis",
    "DFM & Manufacturing",
    "Product Design & Packaging",
    "Aerospace & Flight"
  ],

  // Ordered newest -> oldest. Images placed inline inside matching sections.
  projects: [
    {
      slug: "eco-illini-rear-truss",
      title: "Eco Illini Supermileage: Rear Truss & Firewall",
      category: "Structures & Analysis",
      categories: ["Structures & Analysis", "DFM & Manufacturing"],
      timelineColor: "cobalt",
      period: "Aug 2026 – Present",
      timelineDate: "Aug 2026 – Present",
      location: "Urbana, IL · Year 2",
      status: "Current Build",
      cardThumbnail: "assets/projects/eco26-cad-render.jpg",
      cardFit: "cover",
      summary: "2026–2027 rear chassis redesign replacing a 17.93 lb steel frame with a 5.15 lb carbon fiber Nomex honeycomb firewall & truss system—backed by buckling, bolt preload, FEA, and GD&T.",
      metrics: [
        { label: "Mass Reduction", value: "17.93 → 5.15 lbs (-71%)" },
        { label: "Truss Buckling (Pcr)", value: "18.98 / 45.47 kN" },
        { label: "Flat Firewall FEA", value: "271.0 MPa Max" },
        { label: "M5 Bolt Preload", value: "10,363 N (Class 12.9)" }
      ],
      tags: ["Structures & FEA", "Carbon Composites", "Buckling Analysis", "Bolt Sizing", "ASME Y14.5 GD&T", "Mill & Lathe"],
      reportPdf: "assets/projects/eco-illini-rear-truss-report.pdf",
      embeds: [],
      sections: [
        {
          heading: "Problem Statement & Redesign Objectives",
          paragraphs: [
            "Last year's 2025–2026 steel frame weighed 17.934 lbs, introduced packaging interferences with internal drivetrain/electronics, and suffered from body-mold alignment offsets that caused bolt-hole mismatches during assembly. My goal this year was to redesign the rear chassis into a flush carbon fiber Nomex honeycomb firewall and carbon tube truss system—cutting mass while increasing global rigidity and guaranteeing a 2.0+ Factor of Safety (FOS)."
          ],
          bullets: [
            "Design Iteration Weight Progression: Steel Frame (2025–2026) 17.934 lbs → Slanted Firewall Truss V1 (5.232 lbs) → Flat Firewall Side Trusses V2 (5.152 lbs) → Flat Firewall Horizontal Truss V3 (5.222 lbs).",
            "Flat vs. Slanted Firewall Trade Study: Selected the Flat Firewall (271.012 MPa max stress vs. 376.596 MPa slanted) for pure compression rigidity, simple waterjet cutting, clean vehicle sealing, and unobstructed rear electronics packaging."
          ],
          images: [
            { src: "assets/projects/eco26-cad-render.jpg", caption: "Rear Truss & Firewall CAD assembly replacing the 2025–2026 steel beams" },
            { src: "assets/projects/eco26-fea-flat-firewall.jpg", caption: "Chosen Flat Firewall FEA: 271.012 MPa max stress" },
            { src: "assets/projects/eco26-fea-slanted-firewall.jpg", caption: "Slanted Firewall FEA comparison: 376.596 MPa with combined bending" }
          ]
        },
        {
          heading: "Loads, Tube Buckling & Fastener Sizing",
          bullets: [
            "Vehicle Load Envelope (100 kg total, 40% rear weight, 2x bump): Calculated Fwheel ≈ 800 N, cornering load Fcornering = 125 N (inducing 234 N axial load on 74.5° inward-angled tubes), and driver resting load ≈ 40 N.",
            "Euler & Johnson Buckling (OD 0.86 in, ID 0.75 in, Sy = 90 ksi, SRc = 57): Upper truss strut (L = 19.68 in, SR = 69 > 57) yields Euler Pcr,upper = 18,980 N; lower truss strut (L = 9.84 in, SR = 34.5 < 57) yields Johnson Pcr,lower = 45,474 N.",
            "Class 12.9 M5 Clevis & Baseplate Bolts: Clevis pin shear τpin = 14.08 MPa vs. 18,025 N ultimate (Fult); 4-bolt baseplate shear (77.3 N/bolt), out-of-plane tension (63.5 N/bolt), and prying (123.46 N/bolt) sum to Fext = 186.96 N/bolt and total preloaded Fbolt = 10,363 N.",
            "Component FEA @ 400 N Worst-Case Load: Mounting bracket peaked at 90.572 MPa and 6061 tube connector at 8.877 MPa."
          ],
          images: [
            { src: "assets/projects/eco26-fbd-forces.jpg", caption: "Rear truss cornering force & angled-tube axial load free-body diagram" },
            { src: "assets/projects/eco26-bolt-fbd.jpg", caption: "Clevis pin & 4-bolt baseplate shear, tension, and prying force geometry" },
            { src: "assets/projects/eco26-fea-bracket.png", caption: "Firewall truss mounting bracket Von Mises FEA under 400 N load (90.57 MPa max)" },
            { src: "assets/projects/eco26-fea-connector.png", caption: "6061 aluminum carbon tube connector Von Mises FEA under 400 N load (8.88 MPa max)" }
          ]
        },
        {
          heading: "ASME Y14.5 GD&T, Manufacturing & Competition",
          bullets: [
            "GD&T Drawings: Drafted engineering drawings utilizing a 3-datum reference frame for both the Firewall Truss Attachment V2 and Carbon Tube Connector.",
            "Machining Plan: Firewall truss attachment brackets manually milled from 6061 aluminum; carbon tube connectors turned from 6061 aluminum rod stock on a lathe and center-tapped for threaded rod ends.",
            "BOM & Next Steps: Compiled a $338.66 full BOM (McMaster-Carr M5 fasteners, ball joint rod ends, 6061 stock, Rock West carbon tubes); proceeding with FDM fitment validation prints before final machining and vehicle integration."
          ],
          images: [
            { src: "assets/projects/eco26-gdt-bracket.jpg", caption: "ASME Y14.5 GD&T drawing (3-datum reference frame) for Firewall Truss Attachment V2" },
            { src: "assets/projects/eco26-gdt-connector.jpg", caption: "ASME Y14.5 GD&T drawing for lathe-turned & tapped 6061 Carbon Tube Connector" },
            { src: "assets/projects/eco26-bom.png", caption: "Supermileage Rear Truss Bill of Materials ($338.66 total)" },
            { src: "assets/projects/eco26-gasoline-alley.jpg", caption: "Eco Illini Supermileage team at Gasoline Alley competition" }
          ]
        }
      ]
    },
    {
      slug: "robotic-arm",
      title: "5-DOF Robotic Arm",
      category: "Robotics & Mechatronics",
      categories: ["Robotics & Mechatronics", "DFM & Manufacturing"],
      timelineColor: "teal",
      period: "May 2026 – Present",
      timelineDate: "May 2026 – Present",
      location: "Naperville, IL",
      status: "Active Build",
      cardThumbnail: "assets/projects/robotic-arm-render.png",
      cardFit: "cover",
      summary: "Spatial 5-DOF manipulator featuring custom 15:1 cycloidal and 8:1 planetary gearboxes, RAMPS 1.4 motion control, and a Python/C++ inverse kinematics GUI.",
      metrics: [
        { label: "Cycloidal Gearbox", value: "15:1 (76% eff.)" },
        { label: "Planetary Gearbox", value: "8:1 (87% eff.)" },
        { label: "Press-Fit Tolerance", value: "±0.1 mm PETG" },
        { label: "Structural Parts", value: "20+ CAD Parts" }
      ],
      tags: ["Fusion 360", "Cycloidal Drive", "Arduino Mega", "RAMPS 1.4", "Python IK", "C++"],
      embeds: [],
      sections: [
        {
          heading: "Overview & CAD Architecture",
          paragraphs: [
            "This project bridges mechanical CAD design with embedded electronics and kinematics. Rather than assembling a pre-designed hobby kit, I engineered a 5-DOF spatial manipulator from the ground up to test real-world inverse kinematics, dynamic payload handling, and custom high-reduction gearboxes."
          ],
          images: [
            { src: "assets/projects/robotic-arm-render.png", caption: "Full 5-DOF Robotic Arm CAD assembly render in Fusion 360" }
          ]
        },
        {
          heading: "Mechanical Architecture & Custom Gearboxes",
          bullets: [
            "Zero-Backlash Cycloidal Base: Designed an eccentric cycloidal drive for the base and primary lifting joints (15:1 reduction, 76% measured efficiency) to handle cantilever bending moments while minimizing play.",
            "8:1 Planetary Stage: Engineered a downstream 8:1 planetary gearbox (87% measured efficiency) sized with a 1.5x safety factor against system inertia and static holding loads.",
            "Empirical Efficiency Testing: Built a custom moment-arm test jig applying incremental weights to quantify holding torque, stall limits, and gearbox efficiency.",
            "DFM & Material Selection: Modeled 20+ structural components in Fusion 360 around M3/M4 fasteners and 6810-2RS radial ball bearings, dialing in ±0.1 mm clearances for press-fit bearings, screws, and wiring."
          ],
          images: [
            { src: "assets/projects/robotic-arm-build.png", caption: "Physical hardware build with NEMA 17 stepper motors, bearings, and custom gearboxes" }
          ]
        },
        {
          heading: "Electronics, Control & Inverse Kinematics GUI",
          bullets: [
            "Tapered Mass Distribution: Used high-torque 42 Ncm NEMA 17 steppers at the base/shoulder and lightweight ~130 g NEMA 17 pancake motors at the wrist, paired with an SG90 end-effector servo.",
            "Control Stack & Tuning: Integrated an Arduino Mega 2560 with a RAMPS 1.4 shield and A4988 drivers, calculating and tuning Vref limits via multimeter to protect PETG mounts from thermal deformation.",
            "Inverse Kinematics & Custom GUI: Programmed open-loop inverse kinematics algorithms in Python and C++ to calculate multi-axis joint trajectories, paired with a custom GUI to streamline 3D coordinate inputs and hardware motion control."
          ]
        }
      ]
    },
    {
      slug: "cnc-mold-injection-molding",
      title: "CNC Mold Machining & Injection Molding",
      category: "DFM & Manufacturing",
      categories: ["DFM & Manufacturing", "Product Design & Packaging", "Structures & Analysis"],
      timelineColor: "indigo",
      period: "Oct 2026 – Nov 2026",
      timelineDate: "Oct – Nov 2026",
      location: "Urbana, IL · Individual Project",
      status: "Completed",
      cardThumbnail: "assets/projects/cnc-cad-model.png",
      cardFit: "cover",
      summary: "End-to-end Design for Manufacturability pipeline taking an electric guitar mold cavity from Fusion 360 CAD/CAM and Haas 3-axis CNC milling to Moldflow simulation and injection molding.",
      metrics: [
        { label: "Total CNC Cycle Time", value: "28 min 58 sec" },
        { label: "End-of-Fill Pressure", value: "4.338 MPa Max" },
        { label: "Wall Shear Stress", value: "0.248 MPa Max" },
        { label: "Tooling Setup", value: "1/4\" Flat + 1/8\" Ball" }
      ],
      tags: ["Fusion 360 CAD/CAM", "Moldflow Insight", "Haas 3-Axis CNC", "Injection Molding", "G-Code", "DFM"],
      embeds: [],
      sections: [
        {
          heading: "Project Overview & CAD/CAM Toolpath Generation",
          paragraphs: [
            "Executed a complete individual Design for Manufacturability (DFM) pipeline—taking a custom electric guitar mold cavity from initial 3D CAD and CAM toolpath generation to 3-axis CNC aluminum milling, polymer flow simulation, and physical injection molding. The geometry combines a wide, contoured guitar body with a narrow neck profile to test tooling clearance limits, machining parameter trade-offs, and multi-gate polymer fill behavior.",
            "Modeled an inverted electric guitar pocket in an aluminum block and programmed multi-operation CAM toolpaths in Fusion 360, exporting production G-code for a 3-axis Haas CNC mill."
          ],
          bullets: [
            "Tooling Selection: Utilized a 1/4\" flat end mill (T1) for high-volume bulk roughing and a 1/8\" ball end mill (T2) for re-roughing tight internal contours and finishing passes.",
            "Machining Time Breakdown (28 min 58 sec total): Roughing 8 min 26 sec, Re-Roughing 15 min 51 sec, Finishing (Contouring) 2 min 50 sec, and Finishing (Facing) 1 min 51 sec.",
            "Toolpath & Parameter Trade-Offs: Re-roughing accounted for over half of the cycle time because switching to the smaller 1/8\" ball mill required smaller stepdowns and stepovers to clear the narrow neck and curved body without tool deflection or breakage. Increasing feed rate or stepover cuts cycle time at the expense of higher cutting forces, chatter, visible scallops, stair-stepping, and accelerated tool wear.",
            "DFM Geometry Constraints: Accounted for cylindrical cutter limitations during design—recognizing that rotating tools cannot produce sharp 90° internal corners and that the 1/8\" ball end mill leaves a natural fillet radius where vertical pocket walls meet the flat floor."
          ],
          images: [
            { src: "assets/projects/cnc-cad-model.png", caption: "Fusion 360 CAD model of the electric guitar mold cavity" },
            { src: "assets/projects/cnc-cam-sim.png", caption: "Simulated CAM material-removal toolpath showing roughing, re-roughing, and ball-mill finishing passes" }
          ]
        },
        {
          heading: "Physical 3-Axis CNC Milling & Surface Inspection",
          paragraphs: [
            "Fabricated the aluminum mold block on a Haas CNC vertical mill, translating simulated toolpaths into physical hardware."
          ],
          bullets: [
            "Machine Setup & Zeroing: Mounted the aluminum stock on parallel plates inside a machine vise for level alignment. Established X and Y work offsets using a low-RPM edge finder (compensating for the edge finder radius) and calibrated Z-axis tool offsets individually for each cutter by touching off the top face of the stock, running flood coolant throughout to manage thermal load and improve finish.",
            "Post-Machining Inspection: Inspected the milled cavity for real-world machining artifacts, observing characteristic ball-mill scallop patterns along sloped transitions and minor burrs along the pocket rims—validating the direct relationship between stepover parameters, tool geometry, and final surface quality."
          ],
          images: [
            { src: "assets/projects/cnc-milled-cavity.jpg", caption: "Finished 3-axis CNC-milled aluminum mold cavity showing the contoured guitar body, narrow neck profile, and three machined gate inlets" }
          ]
        },
        {
          heading: "Injection Molding Simulation (Autodesk Moldflow Insight)",
          paragraphs: [
            "Before molding physical parts, exported the negative part geometry attached to a 3-gate sprue-runner-gate system into Autodesk Moldflow Insight to predict fill defects and optimize gating."
          ],
          bullets: [
            "Weld Lines: Predicted weld lines forming along the upper guitar body and neck regions where split melt fronts recombined around the central cutout geometry (meeting angles up to 135°).",
            "Pressure at End of Fill: Evaluated cavity fill pressure distribution, peaking at 4.338 MPa near the three gate inlets and dropping smoothly toward 0 MPa at the far end of the guitar body.",
            "Wall Shear Stress: Monitored mold wall shear stress (peaking at 0.248 MPa) to ensure polymer flow remained within safe thermal and structural limits without material degradation.",
            "Gate Location Optimization: Ran a standalone Best Gate Location suitability analysis without the runner system, identifying the central transition zone near the guitar neck as the optimal single-gate region to balance flow lengths and minimize weld line formation compared to peripheral gating."
          ],
          images: [
            { src: "assets/projects/cnc-sprue-runner-cad.png", caption: "Negative cavity geometry integrated with the 3-gate sprue-runner-gate system" },
            { src: "assets/projects/cnc-moldflow-weldlines.png", caption: "Autodesk Moldflow Insight predicted weld line locations around the central cutout" },
            { src: "assets/projects/cnc-moldflow-pressure.png", caption: "End-of-fill pressure distribution peaking at 4.338 MPa near the three gates" },
            { src: "assets/projects/cnc-moldflow-shear.png", caption: "Mold wall shear stress analysis peaking at 0.248 MPa" },
            { src: "assets/projects/cnc-moldflow-gate.png", caption: "Standalone Best Gate Location suitability map highlighting the central neck transition" }
          ]
        },
        {
          heading: "Physical Injection Molding & Key Takeaways",
          paragraphs: [
            "Mounted the CNC-milled aluminum cavity into the injection molding press and produced the physical thermoplastic part, complete with the sprue and three-gate runner tree.",
            "Key Engineering Takeaway: Bridging CAD, CAM, flow simulation, and physical fabrication reinforced that manufacturability must be engineered from the first sketch. Every geometric decision—from internal corner radii and wall transitions to gate placement—directly dictates cycle time, tooling survival, surface finish, and part quality."
          ],
          images: [
            { src: "assets/projects/cnc-molded-in-cavity.jpg", caption: "As-molded thermoplastic part seated in the aluminum cavity" },
            { src: "assets/projects/cnc-molded-demolded.jpg", caption: "Demolded final part with the 3-gate sprue-runner system attached" }
          ]
        }
      ]
    },
    {
      slug: "rc-bulldozer",
      title: "1:20 Scale RC Bulldozer Reverse Engineering",
      category: "Product Design & Packaging",
      categories: ["Structures & Analysis", "DFM & Manufacturing", "Product Design & Packaging"],
      timelineColor: "indigo",
      period: "Jan 2026 – May 2026",
      timelineDate: "Jan – May 2026",
      location: "Urbana, IL · SE 101",
      status: "Completed",
      cardThumbnail: "assets/projects/cover-rc-bulldozer.png",
      cardFit: "cover",
      summary: "Full teardown, 70+ part parametric CAD reconstruction, multi-stage reduction gearbox modeling, tolerance stack-up analysis, and structural FEA validation.",
      metrics: [
        { label: "Unique Parts Modeled", value: "70+ Components" },
        { label: "Safety Factor (Steel)", value: "7.29 FOS" },
        { label: "Drivetrain Fit", value: "0.3 mm Clearance" },
        { label: "Simulated Load", value: "50 N @ 45°" }
      ],
      tags: ["CAD Reconstruction", "FEA", "BOM", "Exploded Views", "Tolerance Stack-Up"],
      embeds: [
        {
          title: "Interactive 3D CAD Model (Sketchfab)",
          src: "https://sketchfab.com/models/9bde6684b7d54fb2a34e94d50cf661b7/embed"
        }
      ],
      sections: [
        {
          heading: "Teardown & Subassembly Engineering",
          paragraphs: [
            "As part of SE 101: Engineering Graphics and Design at UIUC, I led the mechanical reverse engineering and full CAD reconstruction of a 1:20 scale remote-controlled bulldozer, documenting over 70 unique components."
          ],
          bullets: [
            "Multi-Stage Reduction Gearbox: Modeled a worm gear, 36-tooth gears, and multiple 10–36 tooth gear stacks translating high-speed DC motor output into high-torque track drive.",
            "Tolerance Stack-Up Analysis: Conducted tolerance stack-up analysis on the dual-motor drivetrain, identifying 0.3 mm clearance fits for reliable power transmission.",
            "Subsystem Packaging: Packaged electronics and cabin subsystems inside the chassis, mapping clear envelopes to eliminate linkage interference."
          ],
          images: [
            { src: "assets/projects/rc-bulldozer-cad.png", caption: "Complete 1:20 scale RC Bulldozer assembly reconstruction" },
            { src: "assets/projects/rc-bulldozer-drivetrain.png", caption: "Dual-motor multi-stage gearbox & drivetrain packaging" }
          ]
        },
        {
          heading: "FEA Validation & Manufacturing Documentation",
          bullets: [
            "Structural Simulation: Compared Von Mises stress of ABS vs. steel under a 50 N load on the lifting linkage to optimize weight and obtain a 7.29 FOS.",
            "Documentation: Produced manufacturing documentation including ballooned exploded views, full 70+ item Bills of Materials (BOMs), and kinematic motion animations."
          ],
          images: [
            { src: "assets/projects/rc-bulldozer-fea.png", caption: "Von Mises FEA stress comparison under 50 N bucket load" },
            { src: "assets/projects/rc-bulldozer-exploded.png", caption: "Ballooned exploded view for manufacturing and assembly documentation" }
          ]
        }
      ]
    },
    {
      slug: "eco-illini-supermileage",
      title: "Eco Illini Supermileage: Steering & Braking (2025–2026)",
      category: "DFM & Manufacturing",
      categories: ["Structures & Analysis", "DFM & Manufacturing"],
      timelineColor: "sky",
      period: "Aug 2025 – May 2026",
      timelineDate: "Aug 2025 – May 2026",
      location: "Urbana, IL · Year 1",
      status: "Completed",
      cardThumbnail: "assets/projects/eco-logo.png",
      cardFit: "contain",
      summary: "2025–2026 vehicle steering rack, knuckle, and brake caliper mount CAD, 3 ASME Y14.5 GD&T drawings, 16% weight reduction, and 490 N FEA validation (2.5+ MOS).",
      metrics: [
        { label: "Weight Reduction", value: "~16% Lighter" },
        { label: "Peak FEA Load", value: "490 N (2.5+ MOS)" },
        { label: "Machining Setup", value: "20% Fewer Ops" },
        { label: "Drawings", value: "3x ASME Y14.5 GD&T" }
      ],
      tags: ["Fusion 360", "FEA", "ASME Y14.5 GD&T", "DFM/DFA", "Machining"],
      embeds: [],
      sections: [
        {
          heading: "2025–2026 Steering & Braking Scope",
          paragraphs: [
            "During the 2025–2026 competition season on Eco Illini Supermileage, I contributed to the mechanical design, FEA validation, and machining documentation of critical steering and braking components for our high-efficiency vehicle."
          ],
          images: [
            { src: "assets/projects/eco-steering-cad.png", caption: "Steering knuckle, rack, and brake mount CAD assembly in Fusion 360" }
          ]
        },
        {
          heading: "Analysis, GD&T & Competition Execution",
          bullets: [
            "CAD & Prototyping: Modeled CAD assemblies and 3D-printed physical prototypes for the steering rack, steering knuckle, and brake caliper mount.",
            "Statics & Kinematics: Derived steering and brake caliper forces, spacing, and packaging offsets through free-body diagrams and geometric calculations.",
            "FEA & Lightweighting: Executed FEA in Fusion 360 on steering knuckle components under 490 N peak loads, achieving a 2.5+ margin of safety while reducing component weight by ~16%.",
            "Machinability & Competition Troubleshooting: Drafted 3 machine-ready drawings with ASME Y14.5 GD&T (reducing mill & lathe setups by 20%) and led on-site mechanical troubleshooting during competition."
          ],
          images: [
            { src: "assets/projects/eco-fea.png", caption: "Finite Element Analysis (FEA) stress & deformation validation under 490 N load" }
          ]
        }
      ]
    },
    {
      slug: "hackillinois-robot",
      title: "HackIllinois Sand-Leveling Robot (1st Place)",
      category: "Robotics & Mechatronics",
      categories: ["Robotics & Mechatronics", "DFM & Manufacturing"],
      timelineColor: "emerald",
      period: "Feb 2026",
      timelineDate: "Feb 2026",
      location: "Urbana, IL · HackIllinois",
      status: "1st in Division",
      cardThumbnail: "assets/projects/hackillinois-robot.jpg",
      cardFit: "cover",
      summary: "Autonomous sand-leveling mobile robot built with a laser-cut four-bar parallel linkage, 130 mm front sweeper, and ultrasonic obstacle avoidance.",
      metrics: [
        { label: "Placement", value: "1st Div / 3rd Overall" },
        { label: "Surface Flatness", value: "75.3%" },
        { label: "Front Sweeper", value: "130 mm Width" },
        { label: "Field Size", value: "17+ Collegiate Teams" }
      ],
      tags: ["Four-Bar Linkage", "Laser Cutting", "Ultrasonic Sensing", "Autonomous Control"],
      embeds: [],
      sections: [
        {
          heading: "Mechanical Design & Sensor Integration",
          paragraphs: [
            "Built during HackIllinois 2026 in Urbana, IL, our team engineered an autonomous sand-leveling robot designed to grade uneven terrain over repeated passes while navigating boundaries and obstacles."
          ],
          bullets: [
            "Four-Bar Parallel Linkage: Designed and laser-cut a four-bar linkage mechanism to maintain parallel rake motion across vertical actuation travel.",
            "130 mm Front Sweeper: Fabricated and integrated a 130 mm front sweeper blade tuned to distribute sand evenly without stalling the drivetrain.",
            "Ultrasonic Sensing: Added ultrasonic distance sensing for multi-pass leveling and autonomous obstacle avoidance."
          ],
          images: [
            { src: "assets/projects/hackillinois-robot.jpg", caption: "Sand-leveling tracked robot with laser-cut four-bar linkage, front sweeper, and ultrasonic sensor" }
          ]
        },
        {
          heading: "Arena Testing & Competition Results",
          paragraphs: [
            "Across live sand-pit validation and final judging, our system achieved 75.3% measured surface flatness—placing 1st in our division and 3rd overall out of 17+ collegiate teams."
          ],
          images: [
            { src: "assets/projects/hackillinois-arena.jpg", caption: "Autonomous multi-pass grading test inside the sand arena" },
            { src: "assets/projects/hackillinois-testing.jpg", caption: "Team testing telemetry and navigation control over the sand pit" },
            { src: "assets/projects/hackillinois-presentation.jpg", caption: "Final judging presentation at HackIllinois 2026" },
            { src: "assets/projects/hackillinois-team.jpg", caption: "HackIllinois 2026 winning team (1st in Division, 3rd Overall)" }
          ]
        }
      ]
    },
    {
      slug: "arduino-systems",
      title: "Arduino-Based Reaction Timer & Sensors",
      category: "Robotics & Mechatronics",
      categories: ["Robotics & Mechatronics"],
      timelineColor: "cobalt",
      period: "2026",
      timelineDate: "2026",
      location: "Urbana, IL",
      status: "Completed",
      cardThumbnail: "assets/projects/cover-arduino.png",
      cardFit: "contain",
      summary: "Suite of embedded C/C++ microcontroller builds integrating ultrasonic, IR, and photoresistor sensors with real-time LCD telemetry and hardware timing logic.",
      metrics: [
        { label: "Subsystems Built", value: "3 Hardware Systems" },
        { label: "Language", value: "Embedded C / C++" },
        { label: "I/O Interfaces", value: "Ultrasonic · IR · LCD" },
        { label: "Logic", value: "State Machine + Debounce" }
      ],
      tags: ["Arduino", "Embedded C/C++", "Sensors", "Circuit Prototyping", "Signal Processing"],
      embeds: [],
      sections: [
        {
          heading: "Embedded Hardware Builds",
          bullets: [
            "Multi-Sensor Object Detection: Integrated ultrasonic, infrared (IR), and photoresistor sensors with an LCD display using modular C/C++ logic to fuse analog and digital inputs in real time.",
            "Variable-Speed Reaction Timer: Built an interactive reaction timer with a red-yellow-green LED countdown, potentiometer-controlled pacing, LCD output, and event-driven state machine timing.",
            "Debounced Digital Control: Implemented interrupt/debounce-safe button input handling to cleanly govern microcontroller execution loops."
          ],
          images: [
            { src: "assets/projects/arduino-1.jpg", caption: "Arduino multi-sensor breadboard circuitry and LCD readout" },
            { src: "assets/projects/arduino-2.jpg", caption: "LED countdown & reaction timer hardware setup" }
          ]
        }
      ]
    },
    {
      slug: "lensai-smart-glasses",
      title: "LensAI Intern — Smart Glasses Frame",
      category: "Product Design & Packaging",
      categories: ["Product Design & Packaging", "DFM & Manufacturing"],
      timelineColor: "teal",
      period: "Sep 2025 – Dec 2025",
      timelineDate: "Sep – Dec 2025",
      location: "Sunnyvale, CA · Internship",
      status: "Completed",
      cardThumbnail: "assets/projects/lensai-logo.jpg",
      cardFit: "contain",
      summary: "Compact wearable CAD packaging dual PCBs, batteries, and bone conduction transducers within ±0.1 mm snap-fit tolerances across 12+ FDM iterations.",
      metrics: [
        { label: "Mass Reduction", value: "14% Lighter" },
        { label: "FDM Prototypes", value: "12+ Iterations" },
        { label: "Tolerance Target", value: "±0.1 mm Snap-Fit" },
        { label: "Packaged Hardware", value: "2 PCBs + Dual Batt" }
      ],
      tags: ["SolidWorks", "Wearable Packaging", "FDM Prototyping", "Snap-Fits", "BOMs"],
      embeds: [
        {
          title: "Interactive 3D Smart Glasses Model (Sketchfab)",
          src: "https://sketchfab.com/models/864fc0059739424d8b2edd33c97815f3/embed"
        }
      ],
      sections: [
        {
          heading: "Wearable Packaging Challenge",
          paragraphs: [
            "During my CAD/Mechanical Design internship at LensAI, I engineered the internal and external frame geometry for smart glasses in SolidWorks—balancing tight electronics packaging with everyday wearable ergonomics."
          ],
          bullets: [
            "Electro-Mechanical Integration: Packaged two PCBs, dual batteries, bone conduction transducers, and internal wire routing within minimal temple/frame cross-sections.",
            "Reinforced I/O Cutouts: Configured precise apertures for USB-C charging, status LEDs, and tactile switches while reinforcing thin wall sections to prevent deflection.",
            "Rapid FDM Iteration & BOMs: Executed 12+ 3D-printed iterations cutting frame mass by 14% with ±0.1 mm snap-fit tolerances, and generated BOM & assembly documentation for integration."
          ],
          images: [
            { src: "assets/projects/lensai-cad.png", caption: "Smart glasses frame architecture & internal electronics packaging" }
          ]
        }
      ]
    },
    {
      slug: "model-rocketry",
      title: "High-Altitude Model Rocket (ARC)",
      category: "Aerospace & Flight",
      categories: ["Aerospace & Flight", "Structures & Analysis"],
      timelineColor: "indigo",
      period: "May 2025 – Sep 2025",
      timelineDate: "May – Sep 2025",
      location: "Naperville, IL · Team Captain",
      status: "Completed",
      cardThumbnail: "assets/projects/cover-rocketry.jpg",
      cardFit: "contain",
      summary: "Team Captain for American Rocketry Challenge; simulated 5+ OpenRocket airframes to achieve 4.6% apogee error and <15 G dual-stage recovery for fragile payloads.",
      metrics: [
        { label: "Apogee Accuracy", value: "Within 4.6% Error" },
        { label: "Static Stability", value: "1.5 – 2.0 Caliber" },
        { label: "Landing Load", value: "<15 G (120 g Payload)" },
        { label: "Simulations", value: "5+ OpenRocket Models" }
      ],
      tags: ["OpenRocket", "Aerodynamics", "Laser-Cut DXF", "Telemetry", "Recovery Systems"],
      embeds: [],
      sections: [
        {
          heading: "Simulation, Fabrication & Flight Testing",
          paragraphs: [
            "As Captain for the American Rocketry Challenge team, I oversaw the complete aerospace design lifecycle from OpenRocket aerodynamic modeling and DXF laser cutting to altimeter-tracked test launches."
          ],
          bullets: [
            "Aerodynamic Optimization: Simulated 5+ rocket configurations in OpenRocket to hold a 1.5–2.0 static stability margin (CP vs. CG) across varying wind speeds and launch angles.",
            "Airframe & Payload Protection: Laser-cut custom fins from DXF profiles and engineered a shock-absorbing payload bay with dual-stage parachute recovery, dampening landing deceleration to <15 G for a 120 g payload.",
            "Telemetry-Driven Iteration: Used onboard altimeter telemetry to calibrate launch parameters, hitting target apogee within 4.6% altitude error."
          ],
          images: [
            { src: "assets/projects/rocketry-launch.jpg", caption: "Rocket launch & field testing with altimeter telemetry" }
          ]
        }
      ]
    },
    {
      slug: "personal-cad-builds",
      title: "Personal Design Projects",
      category: "Product Design & Packaging",
      categories: ["Product Design & Packaging", "DFM & Manufacturing"],
      timelineColor: "sky",
      period: "2024 – Present",
      timelineDate: "2024 – Present",
      location: "UIUC Makerspace",
      status: "Ongoing",
      cardThumbnail: "assets/projects/cover-dorm.jpg",
      cardFit: "cover",
      summary: "Independent CAD & FDM 3D-printing explorations—from a 3x upscaled LEGO spacecraft and tolerance-tuned Rubik's Cube tower to custom dorm hardware.",
      metrics: [
        { label: "Scale Build", value: "3x Upscaled LEGO" },
        { label: "CAD Tools", value: "SolidWorks · Fusion 360" },
        { label: "Fabrication", value: "FDM 3D Printing" },
        { label: "Catalog", value: "8+ Functional Builds" }
      ],
      tags: ["SolidWorks", "Fusion 360", "3D Printing", "Tolerance Fits", "Product Design"],
      embeds: [],
      sections: [
        {
          heading: "Precision Interlocking & Scale Modeling",
          paragraphs: [
            "Outside of coursework and engineering teams, I use my dorm makerspace to test interlocking tolerances and dimensional accuracy in SolidWorks and Fusion 360—including a 3x upscaled LEGO spacecraft with clutch-fit geometry and a stackable Rubik's Cube stand tower."
          ],
          images: [
            { src: "assets/projects/dorm-7.png", caption: "3x Upscaled LEGO Spacecraft (precision interlocking parts)" },
            { src: "assets/projects/dorm-2.png", caption: "Rubik's Cube Stackable Stand Tower (tolerance-controlled fitment)" }
          ]
        },
        {
          heading: "Functional Dorm Hardware & Mounts",
          paragraphs: [
            "Designed custom shelving and everyday hardware tailored to dorm constraints, iterating wall thicknesses, snap clearances, and drainage/ergonomic geometry."
          ],
          images: [
            { src: "assets/projects/dorm-4.png", caption: "Custom Bedframe Hanging Shelf" },
            { src: "assets/projects/dorm-6.png", caption: "Bedframe Connecting Shelf Assembly" },
            { src: "assets/projects/dorm-8.png", caption: "Ventilated Dish Sponge Drying Rack" },
            { src: "assets/projects/dorm-5.jpg", caption: "3D-Printed iPhone Desk Holder" }
          ]
        },
        {
          heading: "Desktop Organizers & Makerspace Prints",
          paragraphs: [
            "Additional rapid-prototyping studies for desk organization and multi-color/surface-finish FDM testing."
          ],
          images: [
            { src: "assets/projects/dorm-3.png", caption: "Desktop Pencil & Tool Organizer" },
            { src: "assets/projects/dorm-9.jpg", caption: "Custom UIUC Block I Logo Print" },
            { src: "assets/projects/dorm-1.png", caption: "Personal CAD assembly workspace" }
          ]
        }
      ]
    },
    {
      slug: "vex-robotics",
      title: "VEX Robotics Competition",
      category: "Robotics & Mechatronics",
      categories: ["Robotics & Mechatronics", "DFM & Manufacturing"],
      timelineColor: "emerald",
      period: "Sep 2021 – Mar 2025",
      timelineDate: "Sep 2021 – Mar 2025",
      location: "Naperville, IL",
      status: "2025 Worlds Qualifier",
      cardThumbnail: "assets/projects/cover-vex.jpg",
      cardFit: "cover",
      summary: "Lead Designer & Team Coordinator across 4 seasons; pneumatic clamping, two-stage flex-wheel/hook intake, Innovation Award, 2x State, and 2025 World Championship Qualifier.",
      metrics: [
        { label: "Peak Result", value: "2025 Worlds Qualifier" },
        { label: "Teams Outperformed", value: "40+ Teams" },
        { label: "Team Size Led", value: "6-Member Team" },
        { label: "Honors", value: "Innovation Award · 2x State" }
      ],
      tags: ["Fusion 360", "Pneumatics", "Laser-Cut Hooks", "Team Coordinator"],
      embeds: [
        {
          title: "2025 High Stakes Robot Showcase (YouTube)",
          src: "https://www.youtube.com/embed/Zx2Q8_v9QQo?wmode=opaque"
        }
      ],
      sections: [
        {
          heading: "2025 High Stakes Mechanisms & Worlds Qualification",
          paragraphs: [
            "Across four seasons of VEX Robotics, I served as Lead Designer and senior-year Team Coordinator for a 6-member team—owning game analysis, weighted decision matrices, Fusion 360 CAD modeling, and iterative design reviews."
          ],
          bullets: [
            "Pneumatic Clamping Mechanism: Engineered a pneumatic clamp to securely lock mobile stakes during high-speed dynamic robot motion on the field.",
            "Two-Stage Intake System: Designed a two-stage intake utilizing flex wheels and custom laser-cut hooks to reliably acquire and feed rings onto stakes.",
            "Team Mentorship & Worlds Qualification: Led a 6-member team through mentorship and design reviews, winning an Innovation Award, advancing to State twice, and qualifying for the 2025 World Championships."
          ],
          images: [
            { src: "assets/projects/vex-2025.jpg", caption: "2025 High Stakes Worlds-qualifying robot" },
            { src: "assets/projects/vex-senior-team.jpg", caption: "Senior year robotics team at competition" },
            { src: "assets/projects/vex-state-team.jpg", caption: "State Championship team photo" }
          ]
        },
        {
          heading: "Multi-Season Design Progression (2021–2024)",
          paragraphs: [
            "Each season involved full-system redesigns, balancing drivetrain speed, intake consistency, and packaging complexity under competition constraints."
          ],
          images: [
            { src: "assets/projects/vex-2023.jpg", caption: "2023 season competition robot design" },
            { src: "assets/projects/vex-2022.jpg", caption: "2022 season mechanical build" },
            { src: "assets/projects/vex-2021.jpg", caption: "2021 season competition robot" }
          ]
        }
      ]
    }
  ],

  skillGroups: [
    {
      title: "CAD & Analysis",
      skills: [
        "Fusion 360",
        "SolidWorks",
        "Creo Parametric",
        "OpenRocket",
        "Aery 32",
        "AutoCAD",
        "Onshape",
        "Ansys FEA",
        "Tolerance Analysis"
      ]
    },
    {
      title: "Hardware & Prototyping",
      skills: [
        "3D Printing (FDM)",
        "Mill & Lathe",
        "Bandsaw",
        "GD&T (ASME Y14.5)",
        "DFM / DFA",
        "Laser Cutting",
        "BOMs",
        "Metrology",
        "Rapid Prototyping",
        "Engineering Drawings"
      ]
    },
    {
      title: "Robotics & Software",
      skills: [
        "Python (NumPy, SymPy)",
        "C++",
        "Java",
        "Arduino",
        "Embedded Electronics",
        "Microcontrollers",
        "Mechatronics",
        "Inverse Kinematics",
        "Sensors & Actuators",
        "UART"
      ]
    },
    {
      title: "UIUC Coursework & Languages",
      skills: [
        "ME 270: Design for Manufacturability",
        "TAM 211: Statics",
        "ME 200: Thermodynamics",
        "SE 101: Engineering Graphics & Design",
        "ME 199: Eco Supermileage",
        "MATH 257: Linear Algebra",
        "MATH 285: Differential Equations",
        "MATH 241: Calculus III",
        "PHYS 211 & 212: Mechanics & E&M",
        "CS 101 & CHEM 102",
        "Languages: English, Telugu, Spanish"
      ]
    }
  ]
};
