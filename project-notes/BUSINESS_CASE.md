# Mewsentry business case

Mewsentry is a concept for a smart cat flap. The website is a student prototype: its scan demo is simulated and does not connect to a real camera, AI model, cloud service, or checkout.

## 1. The idea

- **Customer:** Cat owners who let their cats go outdoors and worry about neighborhood cats entering or their own cat bringing home mice and birds. It is especially useful for people who want a cat flap but do not want to leave a normal flap open to every animal.
- **Problem:** A basic cat flap gives any animal access. Microchip-activated flaps can limit entry to a particular pet, but they do not necessarily check whether that pet is carrying prey. Owners may keep the flap closed, supervise their cat, or clean up unwanted “presents” after the cat comes inside.
- **Solution:** Mewsentry would combine a camera with on-device facial recognition and object detection. It checks whether the approaching cat matches an enrolled pet and whether prey is visible in its mouth. It unlocks for the recognized cat when no prey is detected; if prey is detected, it stays locked until the cat drops it. The product should include a safe manual override for situations where the automated decision is wrong.
- **Revenue:** Sell the cat flap as a one-time hardware purchase, with an optional Mewsentry Plus subscription for cloud video storage and activity reports. The prototype displays illustrative prices of $179 and $4.99 per month; these are concept prices, not prices based on manufacturing costs or market research. Hardware sales would need to cover production, shipping, warranty, and support. Subscription revenue would need to cover storage, service operations, and ongoing software updates.

## 2. Where IT creates value

Mewsentry uses IT to add a decision-making service to an everyday pet product. Object detection and facial recognition could differentiate it from a standard flap by checking both *who* is at the door and *what* they may be carrying. Running the checks on the device (edge computing) could make decisions quickly and reduce the need to send identifiable video to the cloud.

The value chain would include product design and manufacturing, distribution, setup, and ongoing support. A direct online sales channel could explain the product and reach customers without relying only on pet-store shelf space; pet retailers and veterinary partners could later help customers discover and install it. Software updates and customer support would continue after the hardware sale. Optional cloud storage and reports could create recurring revenue and customer retention, but the basic entry function should continue to work without a subscription.

Customer-approved reports could show patterns such as entry times or prey alerts. Those data might help improve the product, but they should not be collected or reused without clear consent. A pet-specific face profile may also create some switching costs because a customer would need to enroll their cat again when changing products. Mewsentry should make it easy to export or delete that profile rather than use data lock-in as a barrier.

## 3. Network effects

Mewsentry is mainly a **one-sided product market**: the company sells to cat owners. It is not a two-sided marketplace, and one customer does not automatically make the product more valuable to another customer. Its main value comes from working well for each household and its cat, not from having a large user network.

There could be a limited indirect benefit if many customers opt in to sharing anonymized detection feedback: a larger and more varied set of examples might help improve prey detection across different cats, lighting, and environments. This is only a possibility, not a feature demonstrated by the prototype. It would require explicit consent, careful removal of identifying information, and proof that the data meaningfully improves accuracy. The product should remain useful for the first customer even if no one else shares data, which avoids depending on an “empty network” being filled.

The prototype demonstrates the individual product value, not a network effect. The interactive demo on the home page shows three simulated outcomes: a recognized cat with no prey, prey detected, and an unknown visitor.

## 4. Can it be copied? (the moat question)

Using the VRIN lens:

- **Valuable:** A dependable product could reduce unwanted animal entry and help owners avoid bringing prey indoors.
- **Rare:** The combination of cat recognition and prey checks in one flap could be distinctive, but it is not automatically rare; other pet-product companies could pursue a similar idea.
- **Hard to imitate:** The website and basic concept are easy to copy. A reliable physical product would be harder because a competitor would need to design safe hardware, collect representative training and test data, handle difficult lighting and cat poses, and validate performance in real homes. Those challenges could slow copying, but they do not make imitation impossible.
- **Organized:** The company would need the people and processes to manufacture, test, distribute, update, and support the product. A polished prototype alone does not demonstrate those capabilities.

A larger competitor with an existing pet-product business could copy the website quickly. Building a comparable, tested hardware product would likely take substantially longer—potentially many months or more, depending on engineering, manufacturing, and testing. This is an estimate, not a researched development timeline.

Potential advantages that could strengthen over time include customer trust, a well-tested product, a recognizable brand, and (only with consent and privacy protections) a broader set of examples that helps improve detection. Customers may also find setup convenient once their cat is enrolled, but that should not become forced lock-in. At this stage, Mewsentry has no proven moat; it would need to earn one through product quality, safety, and service.

## 5. Cloud and operations

A real product would need physical prototyping and manufacturing, a camera and edge-computing hardware, software for recognition and detection, secure pet enrollment, mobile or web setup, quality testing, installation instructions, customer support, warranty handling, and a process for software and security updates.

The core recognition and prey check should run on the device so the door can make a quick decision even when the internet is unavailable. The optional subscription could use **PaaS** cloud services for application hosting and **IaaS** storage or computing resources for customer-requested video. A **SaaS** provider could supply services such as customer support software, payment processing, or email. Using established providers could reduce the work of building everything internally, but it creates provider dependence, recurring costs, outages, and data-handling obligations. Mewsentry would need secure access controls, encryption, data-retention limits, backups, a deletion process, and a plan for provider outages. Local entry should not depend on cloud availability.

## 6. Risks and ethics

- **Incorrect decisions:** The AI could mistake another cat for the enrolled cat, fail to recognize the owner’s cat, or miss prey. Test across different cats, lighting, angles, and environments; clearly explain uncertainty; and include a safe manual override. A false prey detection should not trap or endanger an animal.
- **Animal welfare:** Keeping a flap locked could leave a cat outside in unsafe weather or distress it. Owners need control over schedules and overrides, and should not rely on the AI as the only way for a pet to enter or exit. The physical door must also be designed to avoid injury.
- **Privacy:** A camera may capture people, neighboring properties, or other pets. Process video locally where possible, aim the camera only at the entry area, make cloud video storage optional, and provide clear retention and deletion controls.
- **Sensitive data and security:** Face profiles and video could be exposed through a breach or misused. Collect only what is needed, secure devices and accounts, restrict access, provide updates, and avoid using customer footage to train models without informed opt-in consent.
- **Detection bias and reliability:** Performance may vary with coat patterns, camera placement, motion, and prey type. Measure error rates, test on varied real-world examples, and be transparent about what the system can and cannot detect.
- **Subscription fairness and access:** Important safety and entry functions should not be disabled when a subscription ends. Keep the core product useful without cloud storage, explain recurring charges clearly, and make cancellation straightforward.
