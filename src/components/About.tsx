import { skills } from "../data/portfolio";
export function About() {
  return (
    <section
      id="About"
      className="wrap grid md:grid-cols-[1fr_2fr] gap-10 items-center"
    >
      <img
        src="35.webp"
        loading="lazy"
        alt="Mehedi in graduation robes"
        className="w-full max-w-sm aspect-[5/6] object-cover rounded-2xl"
      />
      <div>
        <small>About me</small>
        <h2>From ponds to the open sea</h2>
        <p>
          My first research project took me to Dumki, where I surveyed 100 fish
          farmers about the training they needed. For my master’s degree, I
          turned to a question facing fish nurseries. How does the food given to
          young rohu affect their growth and survival?
        </p>
        <p className="mt-4">
          At the Marine Fisheries Office in Chattogram, I worked aboard fishing
          vessels, recording catches and monitoring fishing activity.
        </p>
        <h3 className="mt-7">Skills</h3>
        <div className="mt-3 flex gap-2 flex-wrap">
          {skills.map((s) => (
            <span className="tag" key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
