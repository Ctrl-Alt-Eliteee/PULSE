export type Category = "ENTC" | "AI" | "Robotics" | "General Knowledge" | "Science";
export type DiagramKind = "signal" | "flow" | "cycle" | "compare" | "layers" | "map" | "orbit";
export type Article = {
  id: string;
  category: Category;
  title: string;
  intro: string;
  explanation: string;
  application: string;
  takeaway: string;
  minutes: number;
  author: string;
  initials: string;
  diagram: { kind: DiagramKind; labels: [string, string, string]; note: string };
  quiz?: { question: string; options: [string, string, string]; answerIndex: number; explanation: string };
  comparison?: { left: { title: string; text: string }; right: { title: string; text: string } };
  references: { label: string; url: string }[];
};

export const categories: Category[] = ["ENTC", "AI", "Robotics", "General Knowledge", "Science"];
export const ARTICLE_SAVED_KEY = "pulse-saved-articles";
export const ARTICLE_LEARNED_KEY = "pulse-learned-articles";
export const ARTICLE_PROGRESS_KEY = "pulse-article-progress";
export const ARTICLE_LIKED_KEY = "pulse-liked-articles";
export const ARTICLE_ACTIVITY_DAYS_KEY = "pulse-learning-activity-days";

export const articles: Article[] = [
  {
    id: "capacitor-blocks-dc", category: "ENTC", title: "A capacitor passes changes and blocks steady current", intro: "The same part blocks a battery and passes a signal, depending on how fast the voltage moves.",
    explanation: "Current through a capacitor only flows while its voltage is changing, because charge has to build on the plates. A battery holds a steady voltage, so after a brief inrush the current stops. An alternating signal keeps reversing, so charge keeps moving and the capacitor looks like a conductor. Its opposition falls as frequency rises: a 100 microfarad capacitor is about 32 ohms at 50 hertz and 0.16 ohms at 10 kilohertz.",
    application: "This is why a speaker crossover sends bass to the woofer through an inductor and treble to the tweeter through a capacitor.", takeaway: "A capacitor does not resist current, it resists change in voltage.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "signal", labels: ["Steady DC", "Changing AC", "Charge flows"], note: "Current flows only while the voltage moves" }, references: [{ label: "Wikipedia: Capacitor (reactance and DC blocking)", url: "https://en.wikipedia.org/wiki/Capacitor" }],
  },
  {
    id: "adversarial-patch", category: "AI", title: "A small sticker can hide you from a camera", intro: "Image models read gradients, so an attacker can design a patch that the model is trained to misread, then print it.",
    explanation: "A detector is a function from pixels to labels, and functions can be differentiated. An adversarial patch is found by optimising a small image so that, wherever it is placed, the model's output moves toward a chosen wrong answer. Because the patch is optimised rather than drawn, it can look like noise or a printed sticker. In a 1920 by 1080 frame, a 40 by 40 patch covers 0.08 percent of the pixels.",
    application: "It also works with a printed sticker held in front of the lens, not only with pixels edited on a disk.", takeaway: "A model sees what its gradients allow an attacker to shape.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "layers", labels: ["Photo", "Sticker", "Wrong label"], note: "A small optimised patch overrides the scene" }, references: [{ label: "Brown et al., Adversarial Patch (arXiv)", url: "https://arxiv.org/abs/1712.09665" }],
  },
  {
    id: "quadcopter-yaw-torque", category: "Robotics", title: "A quadcopter steers by spinning some props harder", intro: "There is no rudder. A quadcopter turns by making one diagonal pair of motors outrun the other.",
    explanation: "Each propeller pushes air down, and the air pushes back with a torque that tries to spin the frame the other way. Opposite propellers turn opposite ways so the torques normally cancel. Speed up the clockwise pair and slow the anticlockwise one, and the frame yaws toward the slower pair. Because drag torque rises with the square of speed, a 5 percent rpm difference gives roughly 10 percent more torque on one side.",
    application: "It is why a quadcopter can hold a heading while hovering, and why a bent prop shows up as a slow yaw drift.", takeaway: "A drone turns without a rudder, by letting one pair of props win.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "flow", labels: ["CW pair faster", "Reaction torque", "Yaw"], note: "Unbalanced prop torque turns the frame" }, references: [{ label: "Wikipedia: Quadcopter (yaw by net torque)", url: "https://en.wikipedia.org/wiki/Quadcopter" }],
  },
  {
    id: "wagon-wheel-aliasing", category: "Science", title: "Why a wheel on film turns backwards", intro: "A film camera takes 24 pictures a second. Turn a spoked wheel fast enough and each picture catches a different spoke.",
    explanation: "Filming is sampling, and a wheel with identical spokes repeats every 360 divided by the number of spokes. If a wheel with twelve spokes turns between 15 and 30 degrees per frame, the next spoke lands slightly short of where the previous one was, so the eye reads a small backward step. At 24 frames a second that is 60 to 120 revolutions per minute; faster, and the wheel appears to crawl forward slowly.",
    application: "Helicopter rotors and drone props do the same on video: the blades look like they hover or turn slowly, while the sound says otherwise.", takeaway: "A camera does not record motion, it samples it, and sampling can lie.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "cycle", labels: ["Frame 1", "Frame 2", "Spoke repeats"], note: "Identical spokes make the frame rate ambiguous" }, references: [{ label: "Wikipedia: Wagon-wheel effect (temporal aliasing)", url: "https://en.wikipedia.org/wiki/Wagon-wheel_effect" }],
  },
  {
    id: "phone-bandwidth", category: "ENTC", title: "A phone call throws away most of your voice", intro: "Telephone audio covers 300 to 3,400 hertz, a thin slice of what you can hear. The rest never leaves the handset.",
    explanation: "Narrowband telephony was designed around intelligibility, not fidelity. Sampling 8,000 times a second captures frequencies up to 4,000 hertz, and 8-bit companding gives 64 kilobits per second, which was a sensible load for the networks of the 1960s. The band 300 to 3,400 hertz carries enough of speech's energy to identify words, so consonants and pitch survive, while the low rumble and the crisp top of a voice are cut away.",
    application: "Hold music sounds thin and 's' and 'f' blur on a bad line because the top octaves that separate them are gone.", takeaway: "A phone call is engineered for being understood, not for being enjoyed.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "signal", labels: ["Wideband voice", "300-3,400 Hz", "Phone line"], note: "Only the middle of the voice survives the codec" }, references: [{ label: "Wikipedia: G.711 (narrowband telephony codec)", url: "https://en.wikipedia.org/wiki/G.711" }, { label: "Wikipedia: Voice frequency (telephony audio bands)", url: "https://en.wikipedia.org/wiki/Voice_frequency" }],
  },
  {
    id: "ipv4-exhaustion", category: "General Knowledge", title: "The internet ran out of addresses years ago", intro: "IPv4 has room for 4.3 billion addresses, fewer than there are people. The fix was to stop giving everyone one.",
    explanation: "An IPv4 address is 32 bits, so the space holds two to the power of 32, about 4.29 billion addresses. In 2011 the central pool ran dry. The stopgap is network address translation: your router holds one public address and hands out private ones behind it, rewriting headers as traffic passes. IPv6 fixes it properly with 128 bits, which is about 340 undecillion addresses, more than enough for anything foreseeable.",
    application: "Your phone, laptop and TV almost certainly share one public address, which is why a service outside your home cannot dial them directly.", takeaway: "The internet did not grow a bigger address book; it hid devices behind one door.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "flow", labels: ["Private devices", "NAT router", "One public IP"], note: "Many devices share a single public address" }, references: [{ label: "Wikipedia: IPv4 address exhaustion", url: "https://en.wikipedia.org/wiki/IPv4_address_exhaustion" }],
  },
  {
    id: "temperature-sampling", category: "AI", title: "A model's temperature dial reshapes its odds", intro: "The same prompt gives different answers because the model samples from a distribution, and one setting sharpens or flattens it.",
    explanation: "A language model ends each step with a score for every token in its vocabulary. Those scores become probabilities through a softmax, and temperature divides them first: below one it exaggerates the gaps, above one it flattens them. Two candidates scoring 2 and 1 come out 73 and 27 percent at temperature 1, 88 and 12 at 0.5, and 62 and 38 at 2. At zero the top token always wins.",
    application: "Coding tools set it near zero for repeatable output; story generators raise it, and the same prompt stops having one right answer.", takeaway: "Temperature does not add knowledge, it only changes how boldly the model picks.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "compare", labels: ["Low temperature", "High temperature", "Same scores"], note: "One dial sharpens or flattens the same distribution" }, references: [{ label: "Hugging Face: How to generate text (sampling and temperature)", url: "https://huggingface.co/blog/how-to-generate" }],
  },
  {
    id: "drone-altitude-thrust", category: "Robotics", title: "A drone loses half its thrust at six kilometres", intro: "Thrust comes from pushing air down. Thin mountain air gives the same propellers far less to push against.",
    explanation: "A rotor's thrust is proportional to air density, and density falls with altitude: the standard atmosphere drops from 1.225 kilograms per cubic metre at sea level to about 0.66 at 6,000 metres, 54 percent of it. To hover the same weight there, a propeller must spin about 1.36 times faster, because thrust goes with the square of speed. That is the margin mountain flyers lose, and why Mars helicopters spin so much faster than Earth ones.",
    application: "At 6,000 m a drone rated for 1 kg lifts about 540 g at the same rpm, so mountain pilots fit larger props.", takeaway: "Altitude is a payload limit, because thrust is only as good as the air.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "compare", labels: ["Sea level", "6,000 m", "54% thrust"], note: "Same propeller, thinner air, less to push against" }, references: [{ label: "NASA Glenn: Earth Atmosphere Model", url: "https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html" }],
  },
  {
    id: "horizon-distance", category: "General Knowledge", title: "The horizon is closer than you think", intro: "Standing at eye height you can see under five kilometres before the Earth curves away from you.",
    explanation: "The horizon is where your line of sight grazes the sphere you are standing on. Its distance is the square root of twice the Earth's radius times your height above the surface, so it grows with the square root of height rather than height itself. At 1.7 metres that is 4.7 kilometres; from a hill 100 metres up it is 36 kilometres; from an airliner at 10 kilometres it is 357.",
    application: "This is why a ship's hull vanishes before its mast, and why a masthead lookout buys distance far more cheaply than a taller deck.", takeaway: "Distance to the horizon grows with the square root of your height.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "map", labels: ["Eye height", "Horizon", "Curvature"], note: "The line of sight is tangent to a sphere" }, references: [{ label: "Wikipedia: Horizon (distance formula and refraction)", url: "https://en.wikipedia.org/wiki/Horizon" }],
  },
  {
    id: "microwave-not-resonance", category: "Science", title: "A microwave does not target a water resonance", intro: "The story that microwaves match a frequency water loves is wrong. Any polar molecule will turn in the field.",
    explanation: "Dielectric heating does not need a resonance: an alternating electric field makes polar molecules rotate as they try to line up, and that rotation becomes heat. All polar molecules join in, over a wide range of frequencies, so the oven's number is a compromise rather than a target. 2.45 GHz gives a 12.2 cm wavelength, which penetrates a couple of centimetres and sits in a band reserved for this use; industrial ovens drop to 915 MHz to reach deeper.",
    application: "A 12.2 cm wave leaves hot and cold spots roughly half a wavelength, 6 cm, apart, and the turntable turns the food through them.", takeaway: "A microwave does not tune to water; it just turns whatever is polar.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "signal", labels: ["2.45 GHz", "Polar molecules", "Heat"], note: "A flipping field makes polar molecules turn, whatever the frequency" }, references: [{ label: "Wikipedia: Microwave oven (dielectric heating and ISM bands)", url: "https://en.wikipedia.org/wiki/Microwave_oven" }, { label: "Wikipedia: ISM radio band", url: "https://en.wikipedia.org/wiki/ISM_radio_band" }],
  },
  {
    id: "gps-50-bits", category: "ENTC", title: "GPS sends its data at fifty bits a second", intro: "The satellites whisper. Their whole navigation message runs slower than a dial-up modem, and a receiver waits minutes for it.",
    explanation: "Each GPS satellite transmits its navigation message at 50 bits per second, spread across a much wider radio band so a faint signal can still be recovered. A full almanac describing every satellite's rough orbit takes 12.5 minutes to arrive; the precise ephemeris for one satellite takes 30 seconds. Range comes from timing the signal's travel, but knowing where to look, and where the satellite is, depends on that trickle of data.",
    application: "Older receivers sat for minutes without an almanac before their first fix, because each satellite's data still arrives at 50 bits a second.", takeaway: "The signal that finds you is mostly spent telling the receiver where to look.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "orbit", labels: ["Satellite", "50 bit/s", "Receiver"], note: "A faint signal carries the constellation's map very slowly" }, references: [{ label: "Wikipedia: GPS signals (navigation message, almanac, ephemeris)", url: "https://en.wikipedia.org/wiki/GPS_signals" }],
  },
  {
    id: "stateless-chat-history", category: "AI", title: "Your chatbot rereads the whole conversation every turn", intro: "The model has no memory of your last message. The app sends the entire chat again, every single time.",
    explanation: "A chat model is stateless: each request carries the system prompt, every earlier message and every earlier reply, plus the new line. The model reads that whole stack and predicts the next tokens. Nothing is retained between calls, so a long conversation costs roughly the sum of its own history, growing with the square of its length. That is why long chats slow down, cost more and start losing the beginning.",
    application: "Fifty turns of a hundred tokens each means 127,500 tokens read in total, about 25 times the text you actually typed.", takeaway: "The model never remembers you; the app keeps resending you to it.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "flow", labels: ["Your turn", "Full history", "Next token"], note: "Every request carries the whole conversation again" }, references: [{ label: "OpenAI API docs: Conversation state", url: "https://platform.openai.com/docs/guides/conversation-state" }, { label: "OpenAI API docs: Key concepts (context length)", url: "https://platform.openai.com/docs/concepts" }],
  },
  {
    id: "robot-arm-torque-reach", category: "Robotics", title: "A robot arm gets weaker the further it reaches", intro: "Torque is force times distance. Extend the same motor twice as far and it lifts half as much.",
    explanation: "Every joint has a torque rating, and torque is force multiplied by the distance from the pivot. A shoulder motor that manages 100 newton metres can hold about 10 kilograms at one metre from its axis, because 10 kilograms weighs 98 newtons. Reach out to two metres and the same motor holds only 5 kilograms. Engineers quote payload at a stated reach for this reason: the number is meaningless without the distance, and the arm's own weight counts too.",
    application: "A lab arm rated 5 kg at 0.5 m holds 2.5 kg at 1 m, and less once its own weight is counted.", takeaway: "Payload without a reach figure is not a specification, it is a hope.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "compare", labels: ["0.5 m reach", "1 m reach", "Half the payload"], note: "The same torque holds half the mass at twice the distance" }, references: [{ label: "Wikipedia: Torque", url: "https://en.wikipedia.org/wiki/Torque" }, { label: "Universal Robots: UR5 collaborative arm", url: "https://www.universal-robots.com/products/ur5-robot/" }],
  },
  {
    id: "noise-cancelling-wavelength", category: "Science", title: "Noise cancelling works on engines, not on voices", intro: "The headphones play the opposite of the noise. That works only when the wavelength is long and the sound is steady.",
    explanation: "A microphone picks up the incoming noise and a processor generates a wave in antiphase, so the two pressures cancel where they meet at your ear. The trick needs the wavelength to be long against any timing error: at 100 Hz a wave is 3.4 metres long, at 4 kHz it is 8.6 centimetres, where a 25 microsecond slip is a tenth of a cycle and most of the noise survives. Low steady rumble cancels; speech does not.",
    application: "Cabin noise in a plane sits below 500 Hz, where a wave is about 69 centimetres long. A crying baby sits far above it.", takeaway: "Cancelling sound needs a long wavelength and a steady, predictable noise.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "signal", labels: ["Noise", "Antiphase wave", "Silence"], note: "Two equal waves in opposite phase add up to nothing" }, references: [{ label: "Wikipedia: Active noise control", url: "https://en.wikipedia.org/wiki/Active_noise_control" }, { label: "Wikipedia: Speed of sound", url: "https://en.wikipedia.org/wiki/Speed_of_sound" }],
  },
  {
    id: "a4-paper-ratio", category: "General Knowledge", title: "Why A4 paper keeps its shape when you halve it", intro: "Fold A4 in half and the halves keep its proportions. Only one ratio does that: the square root of two.",
    explanation: "Take a rectangle and halve it across the long side. For the halves to keep the parent's proportions, the long side must be the short side times the square root of two, because that is the only ratio where a over b equals b over half of a. The A series is built on it: A0 is one square metre, and each step halves the area, so A4 is one sixteenth of a square metre, 210 by 297 millimetres.",
    application: "Print two A5 pages side by side on one A4 sheet and nothing is wasted: the margins and the ratio both line up exactly.", takeaway: "One ratio makes paper fold in half without changing its shape.", minutes: 3, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "compare", labels: ["A4", "Folded A5", "Ratio √2"], note: "Halving the long side leaves the proportions unchanged" }, references: [{ label: "Wikipedia: ISO 216 paper sizes", url: "https://en.wikipedia.org/wiki/ISO_216" }, { label: "Wikipedia: Paper size", url: "https://en.wikipedia.org/wiki/Paper_size" }],
  },
  {
    id: "led-colour-voltage", category: "ENTC", title: "An LED's colour is written in its voltage", intro: "Electrons cross a band gap and leave as light. A wider gap means a bluer photon and a higher voltage.",
    explanation: "In an LED, electrons and holes recombine across the semiconductor's band gap, and the energy released leaves as a photon. Photon energy sets the colour: E equals hc divided by wavelength, so a 625 nm red photon carries 1.98 electronvolts and a 470 nm blue one carries 2.64. The junction therefore needs at least that much energy per electron, which is why the forward voltage rises from red to blue.",
    application: "Measure a red LED and a blue one with a multimeter: about 1.9 volts against about 3, the same gap the colours show.", takeaway: "The colour of an LED is its band gap, so it is also its voltage.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "compare", labels: ["625 nm red", "470 nm blue", "Gap widens"], note: "Shorter wavelength means a wider gap and a higher forward voltage" }, references: [{ label: "Wikipedia: Light-emitting diode", url: "https://en.wikipedia.org/wiki/Light-emitting_diode" }, { label: "Wikipedia: Photon energy", url: "https://en.wikipedia.org/wiki/Photon_energy" }],
  },
  {
    id: "submarine-cables-latency", category: "General Knowledge", title: "The internet is a cable on the seafloor", intro: "Almost every message that crosses an ocean travels through glass, at two-thirds the speed of light. Distance is a hard floor.",
    explanation: "Submarine cables carry nearly all traffic between continents. Inside, light runs through silica at about 200,000 km per second, two-thirds of its vacuum speed, because glass has a refractive index near 1.45. Every kilometre of cable therefore costs about five microseconds, and the real route follows the seabed rather than the straight line on a map. Electronics can be made faster; the physics of glass cannot.",
    application: "Mumbai to Singapore is 3,900 km apart as the crow flies, so a round trip through glass cannot beat about 39 milliseconds.", takeaway: "Speed on the internet is set by distance and glass before bandwidth.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "map", labels: ["Mumbai", "Cable path", "Singapore"], note: "The route follows the seabed, not the straight line" }, references: [{ label: "Wikipedia: Submarine communications cable", url: "https://en.wikipedia.org/wiki/Submarine_communications_cable" }, { label: "Wikipedia: Optical fiber (refractive index and signal speed)", url: "https://en.wikipedia.org/wiki/Optical_fiber" }],
  },
  {
    id: "tokenization-letters", category: "AI", title: "Your AI never sees the letters in a word", intro: "A language model is handed integers, not characters. That is why it can discuss a word and still miscount its letters.",
    explanation: "Before a model reads anything, a tokenizer chops the text into chunks from a fixed vocabulary built by byte pair encoding: frequent strings merge into single tokens, rare ones split into pieces. The model then receives a list of integers and predicts the next integer. No character ever reaches it. A word like 'tokenization' arrives as ' token' plus 'ization', so counting letters means recalling a spelling rather than looking at one.",
    application: "English averages about 0.75 words per token, so a 1,000-word page is roughly 1,330 tokens, and a script the vocabulary handles badly costs more.", takeaway: "The model never sees letters, only the chunks it was taught to expect.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "flow", labels: ["Text", "Tokens", "Integer ids"], note: "Letters are packed into chunks before the model sees them" }, references: [{ label: "OpenAI API docs: Key concepts (tokens)", url: "https://platform.openai.com/docs/concepts" }, { label: "Hugging Face: Tokenization algorithms", url: "https://huggingface.co/docs/transformers/tokenizer_summary" }],
  },
  {
    id: "rotor-tip-mach-limit", category: "Robotics", title: "Why rotor blades are capped by the speed of sound", intro: "Spin a propeller faster and thrust climbs, until the tips approach Mach 1 and shock waves, drag and noise take over.",
    explanation: "More thrust comes from spinning a rotor faster or making its disc wider, but neither is free. As blade tips approach the local speed of sound, shock waves form, drag climbs steeply and the blades roar. Engineers hold tips near Mach 0.7 and add blade area instead of rpm. The limit is set by sound, not the motor: a five-inch drone propeller at 30,000 rpm already moves its tips at 200 metres per second, 59 percent of Mach 1.",
    application: "On Mars, sound travels at 240 m/s, so Ingenuity held 2,700 rpm for Mach 0.7. Pushing past Mach 1 gained 30 percent more lift.", takeaway: "Rpm is not free: the speed of sound, not the motor, caps rotor thrust.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "compare", labels: ["Low tip speed", "Near Mach 1", "Shock waves"], note: "Thrust climbs with tip speed until shock waves take over" }, references: [{ label: "NASA JPL: Rotor blades pushed past Mach 1", url: "https://www.nasa.gov/solar-system/planets/mars/nasa-pushes-next-gen-mars-helicopter-rotor-blades-past-mach-1/" }, { label: "NASA technical memo: Mars helicopter rotor design at Mach 0.7 tip speed", url: "https://rotorcraft.arc.nasa.gov/Publications/files/MSH_WJohnson_TM2020rev.pdf" }],
  },
  {
    id: "skin-effect-rf", category: "Science", title: "High-frequency current only uses the skin of a wire", intro: "Push alternating current faster and it stops using the middle of the wire. At Wi-Fi frequencies, only the surface carries it.",
    explanation: "Alternating current builds a changing magnetic field inside its own conductor. That field induces eddy currents in the metal, and they oppose the flow at the centre while reinforcing it near the surface. The current crowds outward, and the crowding worsens as frequency rises. The depth where current falls to about 37 percent of its surface value is the skin depth, proportional to one over the square root of frequency. Below that layer, the copper is nearly idle.",
    application: "At 60 Hz copper carries current 8.4 mm deep. At 2.45 GHz, inside a microwave, it is 1.3 micrometres, so plating beats solid metal.", takeaway: "A wire is not uniform: frequency decides how much of its metal is working.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "layers", labels: ["Copper core", "Skin depth", "Surface current"], note: "Current crowds to the outside as frequency rises" }, references: [{ label: "Wikipedia: Skin effect", url: "https://en.wikipedia.org/wiki/Skin_effect" }, { label: "Microwaves101: Skin depth", url: "https://www.microwaves101.com/encyclopedias/skin-depth" }],
  },
  {
    id: "fresnel-zone-clearance", category: "ENTC", title: "Radio needs room around the line of sight", intro: "Two antennas can see each other perfectly and still lose the link. Radio does not travel as a thin ray.",
    explanation: "Radio energy fills a cigar-shaped volume around the direct path, called the first Fresnel zone, where indirect waves arrive up to half a wavelength late. Obstructions inside that volume scatter energy away even when the visual path looks clear, so engineers keep about 60 percent of the zone radius free. The zone widens with distance and narrows as frequency rises: a 900 MHz link needs roughly twice the clearance of a 3.5 GHz one over the same span.",
    application: "A 1 km drone video link at 5.8 GHz needs 2.2 m of clear space mid-path; fly low behind a ridge and it drops.", takeaway: "Clear sight is not a clear signal; the path needs space around it.", minutes: 4, author: "Mansi Kale", initials: "MK",
    diagram: { kind: "map", labels: ["Transmitter", "Fresnel zone", "Receiver"], note: "Radio energy fills a volume around the straight line" }, references: [{ label: "Wireless Networking in the Developing World: Radio Physics", url: "https://wndw.net/pdf/wndw2-en/ch02-physics.pdf" }, { label: "ITU-R P.530: Propagation data for terrestrial line-of-sight systems", url: "https://www.itu.int/rec/R-REC-P.530/en" }],
  },
  {
    id: "why-modulation-matters", category: "ENTC", title: "Why modulation lets a message travel farther", intro: "A voice signal is too low in frequency to radiate efficiently from a practical antenna. Modulation gives it a ride.",
    explanation: "A transmitter combines the information signal with a higher-frequency carrier by changing the carrier’s amplitude, frequency, or phase. The resulting waveform can be assigned a suitable radio-frequency band and separated from other transmissions. At the receiver, a demodulator extracts an estimate of the original message. Modulation does not make a signal immune to noise; it gives communication systems a practical way to use the channel and organize signals.",
    application: "AM and FM radio use different carrier properties. Modern digital links use schemes such as phase or quadrature amplitude modulation to represent symbol patterns.", takeaway: "Modulation maps information onto a carrier that can be transmitted and later recovered.", minutes: 3, author: "Aarav Mehta", initials: "AM",
    diagram: { kind: "signal", labels: ["Message", "Carrier", "Modulated"], note: "A changing carrier carries the message" }, references: [{ label: "MIT OpenCourseWare: Receivers, Antennas, and Signals", url: "https://ocw.mit.edu/courses/6-661-receivers-antennas-and-signals-spring-2003/" }],
  },
  {
    id: "antennas-signals", category: "ENTC", title: "How an antenna sends and receives a signal", intro: "An antenna is a bridge between guided electrical energy in a circuit and electromagnetic waves in space.",
    explanation: "When alternating current flows through a transmitting antenna, its changing electric and magnetic fields launch electromagnetic radiation. The antenna’s shape and size influence how it couples energy at different frequencies and in different directions. In receive mode, an arriving electromagnetic field induces a small voltage and current in the conductor. The receiver then filters and amplifies that signal. The same physical antenna can often transmit and receive, though practical systems may use switching, filtering, or separate elements.",
    application: "Phone, Wi-Fi, satellite, and broadcast systems use antennas designed for their frequency bands, size limits, and coverage needs.", takeaway: "An antenna converts between circuit signals and electromagnetic waves.", minutes: 4, author: "Aarav Mehta", initials: "AM",
    diagram: { kind: "flow", labels: ["Circuit", "Antenna", "Radio wave"], note: "Electrical energy ↔ radiated energy" }, references: [{ label: "NASA Space Place: What Is a Satellite?", url: "https://spaceplace.nasa.gov/satellite/en/" }],
  },
  {
    id: "transistors-switch", category: "ENTC", title: "A transistor is a controllable current valve", intro: "Transistors are tiny semiconductor devices that let a small electrical input control a larger current or voltage.",
    explanation: "There are several transistor families, and they work differently. In a bipolar junction transistor, a small base current can control a larger collector current when the device is correctly biased. In a MOSFET, voltage at an insulated gate creates or changes a conductive channel between source and drain. Used in a circuit’s switching region, a transistor represents on and off states; biased in an active region, it can amplify changing signals.",
    application: "A processor contains many MOSFET switches. Audio amplifiers use transistor circuits to reproduce a small input signal at a useful output level.", takeaway: "A transistor controls current; its type and circuit determine how.", minutes: 4, author: "Ishita Kulkarni", initials: "IK",
    diagram: { kind: "flow", labels: ["Control", "Transistor", "Output"], note: "A small input steers a circuit" }, references: [{ label: "All About Circuits: BJT as a Switch", url: "https://www.allaboutcircuits.com/textbook/semiconductors/chpt-4/transistor-switch-bjt/" }],
  },
  {
    id: "analog-digital", category: "ENTC", title: "Analogue and digital signals describe information differently", intro: "The difference is not simply old technology versus new. It is how values are represented.",
    explanation: "An analogue signal can vary continuously over a range, like a microphone voltage that follows air pressure. A digital representation uses a finite set of symbols, commonly bits. To digitize an analogue waveform, a system samples it in time and quantizes each sample to one of a finite number of levels. Sampling rate and quantization resolution affect what can be reconstructed. Real-world electrical signals remain continuous; digital systems encode measurements of them.",
    application: "A phone converts microphone audio into digital samples for processing, storage, and transmission, then converts samples back into an analogue signal for a speaker.", takeaway: "Analogue is continuous; digital uses discrete symbols and finite precision.", minutes: 4, author: "Ishita Kulkarni", initials: "IK",
    diagram: { kind: "compare", labels: ["Continuous", "Sample", "Bit pattern"], note: "Measure a continuous signal as discrete values" },
    quiz: { question: "Which signal can vary smoothly over a range?", options: ["An analogue signal", "A binary bit", "A digital code word"], answerIndex: 0, explanation: "An analogue signal represents values continuously; digital systems encode selected discrete values or symbols." },
    comparison: { left: { title: "Analogue", text: "A continuously varying physical quantity represents the signal." }, right: { title: "Digital", text: "Values are represented with discrete symbols, often bits." } }, references: [{ label: "MIT OpenCourseWare: Receivers, Antennas, and Signals", url: "https://ocw.mit.edu/courses/6-661-receivers-antennas-and-signals-spring-2003/" }],
  },
  {
    id: "wireless-communication", category: "ENTC", title: "What happens between ‘send’ and ‘received’", intro: "Wireless communication is a chain of conversions, with the air acting as the channel between two radio systems.",
    explanation: "A transmitter turns information into symbols, encodes them, and modulates a radio-frequency signal. Its antenna radiates energy. The signal travels through a changing environment, where reflections, absorption, interference, and noise can affect it. A receiver’s antenna picks up part of the wave; radio-frequency circuits select and amplify a band, then demodulation and decoding recover the message. Real systems also use protocols to coordinate access, timing, and error handling.",
    application: "When a phone sends data over Wi-Fi, its radio exchanges frames with an access point, which can forward traffic to another network.", takeaway: "A wireless link needs a transmitter, channel, receiver, and shared rules.", minutes: 4, author: "Aarav Mehta", initials: "AM",
    diagram: { kind: "flow", labels: ["Encode", "Radio channel", "Decode"], note: "Information crosses a physical channel" }, references: [{ label: "All About Circuits: Radio Fundamentals for Cellular Networks", url: "https://www.allaboutcircuits.com/uploads/articles/Radio-fundamentals-for-cellular-networks.pdf" }],
  },
  {
    id: "neural-networks-learn", category: "AI", title: "How a neural network learns from examples", intro: "A neural network learns by adjusting numerical connections until its outputs fit examples more closely.",
    explanation: "Each layer combines incoming values with weights and biases, then applies an activation function. During training, the model makes a prediction and a loss function measures how far it is from the target. Backpropagation calculates how changes in parameters affect that loss; an optimizer then updates the parameters. Repeating this process can uncover useful patterns, but performance on training examples alone is not enough: the model must also be evaluated on data it did not train on.",
    application: "A classifier can learn image features from labelled examples, then estimate which learned category best matches a new image.", takeaway: "Training adjusts parameters; testing checks whether learned patterns generalize.", minutes: 5, author: "Mira Joshi", initials: "MJ",
    diagram: { kind: "layers", labels: ["Inputs", "Hidden layers", "Prediction"], note: "Signals pass through learned connections" },
    quiz: { question: "What changes as a neural network trains?", options: ["Its weights and biases", "The labels in the dataset", "The physical input device"], answerIndex: 0, explanation: "Training uses an optimizer to adjust model parameters so the loss on examples can decrease." }, references: [{ label: "Google Machine Learning Crash Course: Neural Networks", url: "https://developers.google.com/machine-learning/crash-course/neural-networks" }],
  },
  {
    id: "gradient-descent", category: "AI", title: "Gradient descent: taking a careful step downhill", intro: "A model’s loss is a score for its current errors. Gradient descent uses that score to guide parameter updates.",
    explanation: "Imagine the loss as a landscape whose coordinates are model parameters. The gradient points toward the direction of steepest increase. Gradient descent moves parameters in the opposite direction, recomputes the loss, and repeats. The learning rate controls the step size: overly large steps can skip past a useful minimum, while very small ones can make progress slow. In machine learning, gradients are computed from training data, often in batches, and the result depends on the model and objective.",
    application: "A regression model can iteratively adjust its slope and intercept to reduce the difference between predicted and observed values.", takeaway: "Use the loss gradient to choose a parameter update, then measure again.", minutes: 4, author: "Mira Joshi", initials: "MJ",
    diagram: { kind: "map", labels: ["High loss", "Update", "Lower loss"], note: "Small parameter steps descend the loss surface" }, references: [{ label: "Google ML Crash Course: Gradient Descent", url: "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent" }],
  },
  {
    id: "ml-predictions", category: "AI", title: "How machine learning turns data into a prediction", intro: "A prediction is the output of a fitted model applied to input features; it is not a guarantee about the future.",
    explanation: "During training, an algorithm uses examples to fit parameters that capture patterns relevant to a task. At inference time, new input values pass through the learned model to produce an output, such as a class, score, or estimated quantity. The prediction is useful only when the input and task resemble the conditions the model can handle. Data quality, bias, uncertainty, and distribution shifts all affect reliability, so real systems need evaluation and monitoring.",
    application: "A maintenance model might estimate equipment failure risk from temperature and vibration readings, helping a technician decide what to inspect.", takeaway: "A prediction is a model-based estimate that needs context and validation.", minutes: 4, author: "Mira Joshi", initials: "MJ",
    diagram: { kind: "flow", labels: ["Features", "Model", "Estimate"], note: "New inputs pass through fitted parameters" }, references: [{ label: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }],
  },
  {
    id: "edge-ai", category: "AI", title: "Edge AI brings inference closer to the sensor", intro: "Instead of sending every input to a remote server, an edge device can run a trained model locally.",
    explanation: "Edge AI places model inference on or near the device that collects data, such as a camera, phone, or industrial sensor. Local processing can reduce network traffic and avoid waiting for a round trip to a cloud service. It can also help when connectivity is limited, though a device has finite memory, compute, and power. Model training may still happen elsewhere; deployment location and training location are separate design choices.",
    application: "A factory sensor can flag an unusual vibration locally so a control system or operator can respond without first uploading every measurement.", takeaway: "Edge AI runs a model near its data source; it is not automatically trained there.", minutes: 4, author: "Mira Joshi", initials: "MJ",
    diagram: { kind: "compare", labels: ["Sensor", "On-device", "Cloud"], note: "Choose where data is processed" },
    comparison: { left: { title: "Edge inference", text: "A device runs the trained model near the sensor; useful when a local response matters." }, right: { title: "Cloud inference", text: "A remote server runs the model; useful when a service needs centralized compute." } }, references: [{ label: "IBM: What Is Edge AI?", url: "https://www.ibm.com/think/topics/edge-ai" }],
  },
  {
    id: "ai-vs-programming", category: "AI", title: "AI and traditional programming start from different places", intro: "In ordinary rule-based code, people specify the steps. In machine learning, examples help fit a model.",
    explanation: "A program applies instructions written by a developer to its inputs. This works well when the rules are clear and can be expressed reliably. A machine-learning workflow instead chooses a model family and uses data plus an objective to fit parameters. The resulting model can capture patterns that are hard to encode as hand-written rules, but it may be less transparent and can fail outside its training conditions. AI is a broad field; not every AI system learns from data.",
    application: "A fixed tax calculation is usually expressed as explicit rules. Identifying objects in varied photographs may benefit from a trained vision model.", takeaway: "Choose explicit rules for known logic and learned models for pattern-heavy tasks.", minutes: 4, author: "Mira Joshi", initials: "MJ",
    diagram: { kind: "compare", labels: ["Rules", "Examples", "Task"], note: "Two ways to build computational behaviour" },
    comparison: { left: { title: "Traditional code", text: "A person writes explicit rules that transform inputs into outputs." }, right: { title: "Machine learning", text: "A training process fits a model from examples, then applies it to new inputs." } }, references: [{ label: "IBM: Artificial Intelligence Basics", url: "https://www.ibm.com/design/ai/basics/ai/" }],
  },
  {
    id: "robot-sensors", category: "Robotics", title: "Sensors give a robot measurements, not understanding", intro: "A robot’s view of the world starts with physical measurements that its controller must interpret.",
    explanation: "A camera measures light, an encoder measures rotation, and an inertial sensor measures acceleration and angular motion. These readings are converted into signals that software can process. Every sensor has limits: noise, delay, range, and ambiguity. A robot may combine several measurements to estimate its position or detect an object, but the estimate depends on assumptions and calibration. Sensing therefore supports perception; it is not the same as human-like understanding.",
    application: "A mobile robot can combine wheel encoders with inertial readings to estimate movement between camera observations.", takeaway: "Sensors turn physical effects into data that a controller can use.", minutes: 4, author: "Dev Shah", initials: "DS",
    diagram: { kind: "flow", labels: ["World", "Sensor", "Estimate"], note: "Physical signals become usable measurements" }, references: [{ label: "IEEE Robotics & Automation Society: Sensors and Sensing", url: "https://www.ieee-ras.org/ras-university/?ras_page=docs%2Fchap2_sensing%2Fsensors-and-sensing" }],
  },
  {
    id: "robot-actuators", category: "Robotics", title: "Actuators are how robots affect the world", intro: "If sensors provide the inputs, actuators provide the physical outputs: motion, force, light, or sound.",
    explanation: "An actuator converts a control command and an energy source into an action. Electric motors create rotation; a servo combines a motor with a position-control mechanism; pneumatic and hydraulic actuators use pressurized fluids. A robot’s controller chooses commands, while drivers and power electronics deliver the needed current or pressure. Actuators have limits such as torque, speed, travel, heat, and backlash, so software must plan movements within the hardware’s capability.",
    application: "A gripper’s motor can close fingers around an object, while a joint actuator positions the arm to reach it.", takeaway: "Actuators convert control signals and energy into useful physical action.", minutes: 4, author: "Dev Shah", initials: "DS",
    diagram: { kind: "flow", labels: ["Command", "Actuator", "Motion"], note: "Electrical or fluid power becomes action" }, references: [{ label: "NASA Mars Exploration: Robotics Activities", url: "https://mars.nasa.gov/files/mep/robotics_activities.pdf" }],
  },
  {
    id: "feedback-systems", category: "Robotics", title: "Feedback helps a robot correct its movement", intro: "A feedback controller repeatedly compares what happened with what was requested.",
    explanation: "The desired value is a reference. A sensor measures the system’s output, and the controller forms an error from the difference between reference and measurement. It uses that error to choose a new actuator command. The loop runs again as the system changes. Good feedback can reject disturbances and reduce steady error, but tuning matters: a poorly chosen controller can oscillate or respond too slowly. Many robot joints use encoder feedback to track their commanded positions.",
    application: "If a motor shaft falls behind its target angle under load, a controller can increase drive effort based on the measured position error.", takeaway: "Measure, compare, correct, and repeat: that is the feedback loop.", minutes: 4, author: "Dev Shah", initials: "DS",
    diagram: { kind: "cycle", labels: ["Target", "Controller", "Sensor"], note: "Measured output feeds the next correction" }, references: [{ label: "IEEE Robotics & Automation Society: Sensors and Sensing", url: "https://www.ieee-ras.org/ras-university/?ras_page=docs%2Fchap2_sensing%2Fsensors-and-sensing" }],
  },
  {
    id: "drone-navigation", category: "Robotics", title: "How an autonomous drone estimates where it is", intro: "A drone must estimate its motion and surroundings while gravity, wind, and sensor noise keep changing the picture.",
    explanation: "An inertial measurement unit reports angular motion and acceleration, which can track rapid changes but drifts when integrated over time. Satellite navigation can provide an external position reference outdoors, but signals may be unavailable or obstructed. Cameras, range sensors, and barometers can add information. A flight controller combines measurements, estimates state, plans a route, and commands motor speeds. The exact sensor mix depends on the aircraft and operating environment.",
    application: "A drone may use inertial data for fast stabilization and satellite positioning to follow a broad outdoor route.", takeaway: "Navigation is an estimate assembled from sensors with different strengths and limits.", minutes: 5, author: "Dev Shah", initials: "DS",
    diagram: { kind: "map", labels: ["IMU", "Position", "Route"], note: "Fuse measurements to estimate motion" }, references: [{ label: "NASA JPL: Ingenuity", url: "https://www.jpl.nasa.gov/missions/ingenuity/" }],
  },
  {
    id: "obstacle-avoidance", category: "Robotics", title: "How robots detect and avoid obstacles", intro: "Avoidance begins with sensing a possible collision, then choosing a safe action under uncertainty.",
    explanation: "Ultrasonic sensors estimate distance from returning sound, cameras infer objects and free space from images, and laser range sensors measure distances across many directions. Each method has blind spots: surfaces can reflect sound unpredictably, images depend on lighting, and range sensors can miss or misread some materials. A robot turns measurements into an obstacle map or warning zone, predicts whether its path intersects it, then slows, stops, or replans.",
    application: "A small indoor robot can use a forward distance sensor to stop before a wall and turn toward a clearer path.", takeaway: "Detection is only step one; safe avoidance also needs a decision and control action.", minutes: 4, author: "Dev Shah", initials: "DS",
    diagram: { kind: "map", labels: ["Sense", "Plan", "Avoid"], note: "A path changes when the free space changes" }, references: [{ label: "IEEE Robotics & Automation Society: Sensors and Sensing", url: "https://www.ieee-ras.org/ras-university/?ras_page=docs%2Fchap2_sensing%2Fsensors-and-sensing" }],
  },
  {
    id: "indian-parliament", category: "General Knowledge", title: "A quick map of how India’s Parliament works", intro: "India’s Union Parliament has two Houses and the President as a constituent part of Parliament.",
    explanation: "The Lok Sabha is the House of the People; the Rajya Sabha is the Council of States. Members debate, examine, and vote on proposed laws, and Parliament also scrutinizes government work and public finances. For an ordinary Bill, passage by both Houses followed by the President’s assent is the usual route to becoming law. Money Bills have a distinct procedure, with the Lok Sabha holding a stronger role. Parliamentary committees can examine issues and proposed legislation in more detail.",
    application: "A student following a Bill can track its introduction, House debates, committee examination where referred, votes, and assent.", takeaway: "Parliament makes laws, scrutinizes government, and includes two Houses with different roles.", minutes: 5, author: "Kabir Anand", initials: "KA",
    diagram: { kind: "layers", labels: ["Lok Sabha", "Rajya Sabha", "President"], note: "Three constituents in the Union Parliament" }, references: [{ label: "Digital Sansad: Introduction to Parliament", url: "https://sansad.in/ls/about/introduction" }],
  },
  {
    id: "time-zones", category: "General Knowledge", title: "Why the world uses time zones", intro: "Earth rotates, so local solar time changes with longitude. Shared clocks make coordination practical.",
    explanation: "As Earth turns eastward, the Sun appears to cross the sky at different times in different places. A simple geometric model divides 360 degrees of longitude into 24 zones, roughly 15 degrees each, corresponding to about one hour. Real boundaries are adjusted by governments for geography, transport, and administration; some offsets are not whole hours. Coordinated Universal Time provides a reference for comparing times, while daylight-saving rules can alter local civil time in some regions.",
    application: "Airlines, online meetings, and distributed engineering teams use a shared reference such as UTC to avoid ambiguous schedules.", takeaway: "Time zones coordinate local clocks around Earth’s rotation; borders are political too.", minutes: 4, author: "Kabir Anand", initials: "KA",
    diagram: { kind: "orbit", labels: ["Rotation", "Longitude", "Local time"], note: "Different longitudes face the Sun at different moments" }, references: [{ label: "NIST: Time and Frequency from A to Z", url: "https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-ti" }],
  },
  {
    id: "constitution-structure", category: "General Knowledge", title: "How India’s Constitution is organized", intro: "The Constitution is a framework for public institutions, powers, procedures, and rights—not one short list of rules.",
    explanation: "Its text begins with a Preamble and is organized into Parts and Articles, with Schedules supplying additional details. Articles establish principles and rules on topics such as institutions, citizenship, rights, and relations between levels of government. Amendments change the text through a procedure set out in the Constitution. Courts interpret constitutional provisions in cases, while statutes and rules operate beneath the constitutional framework. The numbering and wording have changed over time, so current official text matters.",
    application: "When a policy question arises, readers can identify the relevant Part or Article and compare it with current legislation and court interpretation.", takeaway: "Think of the Constitution as a structured, amendable framework for government and rights.", minutes: 4, author: "Kabir Anand", initials: "KA",
    diagram: { kind: "layers", labels: ["Preamble", "Parts + Articles", "Schedules"], note: "A framework with nested sections" }, references: [{ label: "India Code: Constitution of India", url: "https://www.indiacode.nic.in/handle/123456789/10230?view_type=browse" }],
  },
  {
    id: "central-banks", category: "General Knowledge", title: "How a central bank can influence an economy", intro: "A central bank influences financial conditions, but it cannot directly set every price or guarantee a particular outcome.",
    explanation: "A central bank can use policy rates and liquidity operations to influence short-term market rates. Changes can pass through to banks’ funding costs, lending and deposit rates, borrowing, spending, and ultimately demand and inflation, with delays and varying strength. Expectations and global conditions also matter. In India, the Reserve Bank of India conducts monetary policy within a legal framework and publishes its policy decisions. Monetary policy is distinct from government taxation and spending, though the effects interact.",
    application: "A change in a policy rate may affect the interest charged on some loans over time, which can influence household and business decisions.", takeaway: "Central banks steer monetary conditions through channels; transmission is indirect and delayed.", minutes: 5, author: "Kabir Anand", initials: "KA",
    diagram: { kind: "flow", labels: ["Policy", "Credit costs", "Demand"], note: "Rate changes travel through financial channels" }, references: [{ label: "Reserve Bank of India: Monetary Policy Overview", url: "https://www.rbi.org.in/scripts/FS_Overview.aspx?fn=2752" }],
  },
  {
    id: "geography-basics", category: "General Knowledge", title: "Latitude, longitude, and why maps distort", intro: "Coordinates locate places on a curved Earth, while a flat map must trade off some geometric properties.",
    explanation: "Latitude measures angular position north or south of the equator. Longitude measures angular position east or west of a chosen prime meridian. Together, coordinates identify a location, while elevation describes height relative to a reference surface. To draw the globe on a flat sheet, a map projection transforms a curved surface. Every projection distorts something—area, shape, distance, or direction—so a map should be chosen for its purpose rather than treated as a perfect miniature Earth.",
    application: "A navigation map may prioritize direction and local shape, while a thematic map might preserve area to compare regions fairly.", takeaway: "Coordinates locate; projections flatten the globe with unavoidable trade-offs.", minutes: 4, author: "Kabir Anand", initials: "KA",
    diagram: { kind: "map", labels: ["Latitude", "Longitude", "Projection"], note: "A curved grid becomes a flat map" }, references: [{ label: "U.S. Geological Survey: Map Projections", url: "https://www.usgs.gov/faqs/how-are-different-map-projections-used" }],
  },
  {
    id: "satellite-orbits", category: "Science", title: "A satellite stays in orbit by continually falling around Earth", intro: "Gravity does not switch off in orbit. A satellite keeps missing the ground as it moves forward.",
    explanation: "Gravity continually accelerates an orbiting object toward Earth. At the same time, the object has sideways velocity. Its path curves as it falls, and if speed and direction suit the orbit, the curved path keeps carrying it around Earth instead of into the surface. Different orbital heights and shapes produce different periods and coverage patterns. Drag, gravity from other bodies, and other forces can perturb an orbit, so spacecraft may need small corrections.",
    application: "A low-Earth observation satellite can pass over different regions as Earth rotates beneath its orbital path.", takeaway: "Orbit is continuous free fall combined with enough sideways motion.", minutes: 4, author: "Nisha Rao", initials: "NR",
    diagram: { kind: "orbit", labels: ["Gravity", "Forward motion", "Orbit"], note: "The falling path curves around Earth" },
    quiz: { question: "What keeps an object in orbit around Earth?", options: ["Gravity plus sideways motion", "No gravity in space", "Continuous rocket thrust"], answerIndex: 0, explanation: "Gravity continually bends the path while sideways velocity carries the object forward around Earth." }, references: [{ label: "NASA Space Place: What Is a Satellite?", url: "https://spaceplace.nasa.gov/satellite/en/" }],
  },
  {
    id: "semiconductors", category: "Science", title: "How semiconductors make electronic control possible", intro: "Semiconductors sit between conductors and insulators, and their conductivity can be changed in useful ways.",
    explanation: "In a crystal such as silicon, electrons occupy energy bands. Temperature, light, electric fields, and carefully added dopant atoms influence how many charge carriers can move. Combining regions with different doping creates junctions; applying voltage changes how carriers cross them. Devices such as diodes and transistors use these behaviours to rectify, switch, or amplify signals. Fabrication places many such structures into a small integrated circuit, where materials and geometry matter as much as the simplified circuit symbol.",
    application: "A MOSFET uses an electric field at its gate to control a channel, making it a fundamental switch in digital electronics.", takeaway: "Semiconductor behaviour can be engineered to control charge flow.", minutes: 5, author: "Ishita Kulkarni", initials: "IK",
    diagram: { kind: "layers", labels: ["P region", "Junction", "N region"], note: "Material structure shapes charge movement" }, references: [{ label: "All About Circuits: Semiconductor Devices", url: "https://www.allaboutcircuits.com/textbook/semiconductors/" }],
  },
  {
    id: "blue-sky", category: "Science", title: "Why the daytime sky looks blue", intro: "The atmosphere scatters sunlight, and shorter visible wavelengths are scattered more strongly by air molecules.",
    explanation: "Sunlight contains a range of visible wavelengths. When it enters the atmosphere, small gas molecules scatter light; in the Rayleigh-scattering regime, shorter wavelengths scatter more strongly than longer ones. Blue light therefore reaches our eyes from many directions across the sky. The exact colour we perceive also depends on the Sun’s position, atmospheric particles, and how human vision responds to different wavelengths. Near sunset, sunlight travels through more atmosphere, changing which colours dominate the direct beam.",
    application: "The same wavelength-dependent scattering helps explain why clear midday skies and low-Sun skies can look different.", takeaway: "Air molecules scatter shorter blue wavelengths more than longer red wavelengths.", minutes: 3, author: "Nisha Rao", initials: "NR",
    diagram: { kind: "signal", labels: ["Sunlight", "Air molecules", "Blue scatter"], note: "Shorter wavelengths scatter in many directions" }, references: [{ label: "NASA Space Place: Why Is the Sky Blue?", url: "https://spaceplace.nasa.gov/blue-sky/en/" }],
  },
  {
    id: "vaccines-memory", category: "Science", title: "How vaccines help the immune system prepare", intro: "Vaccines expose the immune system to an antigen or instructions related to one, without requiring the target disease itself.",
    explanation: "The immune system recognizes features called antigens and can respond by activating immune cells and producing antibodies. Some activated B and T cells become memory cells. If the immune system encounters the relevant pathogen later, these cells can support a faster or stronger response. Vaccine platforms differ in how they present an antigen or cause it to be made. Protection is not always complete or permanent, and recommendations depend on the vaccine, person, and current public-health guidance.",
    application: "Immunization programmes use vaccines to help reduce the risk and spread of particular infectious diseases across communities.", takeaway: "Vaccines train immune recognition and memory; effects vary by vaccine and person.", minutes: 4, author: "Nisha Rao", initials: "NR",
    diagram: { kind: "cycle", labels: ["Antigen", "Response", "Memory"], note: "Recognition can prepare a later response" }, references: [{ label: "CDC: Explaining How Vaccines Work", url: "https://www.cdc.gov/vaccines/basics/explaining-how-vaccines-work.html" }],
  },
  {
    id: "electricity-generation", category: "Science", title: "How a generator turns motion into electricity", intro: "Many power stations use a turbine to turn a generator, converting mechanical energy into electrical energy.",
    explanation: "A generator uses electromagnetic induction: changing magnetic flux through a coil induces an electromotive force. In common designs, a rotating magnetic field and stationary coils—or rotating coils in a magnetic field—create alternating voltage. Different sources provide the mechanical input: steam, falling water, wind, or another prime mover. Solar photovoltaic panels are different: they convert light to electrical energy directly rather than using a turbine-generator set.",
    application: "In a hydroelectric plant, moving water turns a turbine connected to a generator; transformers then help move the power through the grid.", takeaway: "Most turbine power plants generate electricity by changing magnetic flux in a generator.", minutes: 4, author: "Ishita Kulkarni", initials: "IK",
    diagram: { kind: "flow", labels: ["Motion", "Generator", "Electricity"], note: "Mechanical input becomes electrical output" }, references: [{ label: "U.S. Department of Energy: Electricity Production and Distribution", url: "https://afdc.energy.gov/fuels/electricity-production" }],
  },
];

export function getArticle(id: string) { return articles.find((article) => article.id === id); }
export function getRelatedArticles(article: Article, limit = 3) {
  return articles.filter((candidate) => candidate.id !== article.id && candidate.category === article.category).slice(0, limit);
}
