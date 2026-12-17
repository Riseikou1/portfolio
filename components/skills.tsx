import Image from "next/image";
import { skills } from "../app/portfolio";

export function Skills() {
  return (
    <section className="wrap section skills" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="skills-intro">
        <h2 id="skills-title">Technical skills</h2>
        <p>I use Python and PyTorch for model training and evaluation, and FastAPI and React to put models and research tools in front of users.</p>
        <details className="research-notes">
          <summary>Research &amp; training interests</summary>
          <p>I work with transformers and cross-attention for computer vision and language models. I’m exploring the Muon optimizer, FlashAttention-3, distributed training, mixed precision, and GPU profiling.</p>
        </details>
      </div>
      <div className="toolkit">
        {skills.map(({ label, tools }) => (
          <div key={label}>
            <h3>{label}</h3>
            <ul>
              {tools.map(([name, icon]) => (
                <li key={icon}>
                  <Image width={18} height={18} unoptimized src={`/skills/${icon}.svg`} alt="" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
