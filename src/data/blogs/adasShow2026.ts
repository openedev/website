import { BlogPost } from "../blogTypes";

const blog: BlogPost = {
  title: "THE ADAS SHOW 2026, Pune: self-correction on the moving scene",
  slug: "adas-show-2026",
  excerpt:
    "ARAI ADAS Test City, Takwe, Pune, 3 December. Edgeble is an exhibiting partner. Two displays: the cars' own recordings replayed without and with the judge, and the platform under them.",
  content: `
    <p class="text-xl mb-6">
      Every output of a model is a claim. On a line some claims are wrong; on the road the wrong ones reach the driver as warnings, and the driver switches the system off. At <strong>THE ADAS SHOW 2026</strong>, edition 4 at the ARAI ADAS Test City in Pune, we show the same runtime that corrects claims on a battery line doing it in a car: beside the model, on the device, with a signed ledger of every verdict.
    </p>

    <h3 class="text-2xl font-bold text-white mb-4 mt-10">Where and when</h3>
    <p class="text-xl mb-6">
      <strong>THE ADAS SHOW 2026, edition 4</strong>, exhibiting partner<br />
      ARAI ADAS Test City, Takwe, Pune<br />
      <strong>Wednesday 3 December 2026</strong>, conference, exhibition and live track demonstrations
    </p>

    <figure class="my-10">
      <img src="/images/blog-adas-show-2026.jpg" alt="A cabin camera frame twice: the drowsiness alarm as the function raises it, and the same frame with the alarm held by the judge and the reason on the cluster" class="w-full rounded-xl" loading="lazy" />
      <figcaption class="text-sm text-white/60 mt-3">Same frame, same model. Left, the drowsiness function as installed. Right, the alarm held by the judge, PERCLOS flat against the driver's own baseline, the reason on the cluster.</figcaption>
    </figure>

    <h3 class="text-2xl font-bold text-white mb-4 mt-10">The moving scene</h3>
    <p class="text-xl mb-6">
      Lines are a fixed scene: one camera, one object at a time, a reference bank of confirmed examples. A vehicle is a moving scene: the claim is about a driver or a lane over the last second, the evidence comes from other sensors, and the cost of a wrong claim is a driver who stops trusting the warning. The standards know it. Euro NCAP's 2026 driver monitoring protocol asks for only 40 percent detection of drowsiness but caps false alarms at one in two driving hours, because a switched-off system detects nothing. J.D. Power found 61 percent of drivers who find the alerts annoying switch them off.
    </p>

    <h3 class="text-2xl font-bold text-white mb-4 mt-10">Display 1: without correction, with correction</h3>
    <p class="text-xl mb-6">
      Two cars in Hyderabad in November, a Honda Jazz and a Kia Sonet, four cameras each on the Edgeble 6 TOPS module. Their recordings are replayed twice through the same engine, the judge off and the judge active, and shown side by side. Driver drowsiness: the eye-state model reads the lids closed, the alarm fires; with the judge the alarm is held while the evidence settles, and the driver sees the amber nudge and the reason. Lane departure: a real lane change without the indicator is warned on both sides, confirmed against the lane edge's own continuity and the camera's own yaw, with one row in the ledger. Nothing is masked: a real closure is still an alarm, a real departure is still warned.
    </p>

    <figure class="my-10">
      <img src="/images/blog-adas-show-2026-ldw.jpg" alt="A road frame twice: lane departure as installed, and the same lane change confirmed by the judge" class="w-full rounded-xl" loading="lazy" />
      <figcaption class="text-sm text-white/60 mt-3">Lane departure on the Jazz. Left, as installed. Right, the same lane change confirmed by the judge, the warning shown with its evidence.</figcaption>
    </figure>

    <h3 class="text-2xl font-bold text-white mb-4 mt-10">What the judge reads</h3>
    <p class="text-xl mb-6">
      Evidence from three layers, none of it from the model that made the claim. Model: the claim over time and the driver's own baseline. Physical: head pose, lane wander from the road camera, the camera's own yaw, IMU and GPS. Compute: can the camera see, is the frame in time. A warning is withheld only on evidence from two different layers; one contradiction holds it for a bounded time; no evidence means the driver is told the camera cannot see; no memory of the driver yet means the model's decision stands. The judge never raises a warning the model did not claim.
    </p>

    <h3 class="text-2xl font-bold text-white mb-4 mt-10">Display 2: the platform under it</h3>
    <p class="text-xl mb-6">
      The Edgeble 6 TOPS module with four GMSL2 or USB cameras, the correction runtime beside any model, the toolchain that builds the memory from a few confirmed examples, and the ledger the fleet produces: every warning and every withheld warning with its evidence, which is the validation file the mandate asks for. India's AIS-184 and AIS-188 bring drowsiness, lane departure, blind spot and moving-off functions to every new M2, M3, N2 and N3 vehicle from 1 January 2028.
    </p>

    <h3 class="text-2xl font-bold text-white mb-4 mt-10">Two ways to get it</h3>
    <p class="text-xl mb-6">
      The box, with correction built in, for fleets and the 2028 retrofit. Or the correction runtime beside your own model on your own silicon, Rockchip, NXP or Qualcomm, for OEMs, Tier-1 camera suppliers and driver monitoring vendors; your model and your HMI stay as they are.
    </p>

    <p class="text-xl mb-6">
      Come to the stand, or write to <a href="mailto:srinivas@edgeble.ai" class="text-white underline underline-offset-4">srinivas@edgeble.ai</a>. The line story is on <a href="/blog/embeddedworld-india-2026-booth" class="text-white underline underline-offset-4">the Embedded World India booth post</a>.
    </p>
  `,
  author: "Jagan Teki",
  date: "2026-12-02",
  readTime: "3 min read",
  image: "/images/blog-adas-show-2026.jpg",
  tags: ["THE ADAS SHOW", "ADAS", "Self-Correction", "Physical AI", "Driver monitoring", "Lane departure"],
  type: "news",
  category: "Conference",
};

export default blog;
