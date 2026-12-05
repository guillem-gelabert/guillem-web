import styles from "./pad-instrument.module.css";

export function PadIntroduction() {
  return (
    <>
      <header className={styles.hero}>
        <h1>How are<br />you doing?</h1>
      </header>
      <section aria-label="About the PAD model" className={styles.articleIntroduction}>
        <p>I know how language works. I know what sayings are and I know that not everything must be taken literally. And yet I get anxious whenever I’m faced with a <em>how are you doing</em>.</p>
        <p>Sometimes it is just a greeting. I can deal with this. I take a breath. <em>Good, thanks. You?</em> Actually I tend to forget about the You.</p>
        <p>But sometimes people mean it when they ask, which is a lot worse. First of all, it might be none of their business. But my discomfort is mostly because I don’t know myself how I’m doing. What should I tell them? I don’t want them to think that my manliness or lack thereof is what’s stopping me from giving an answer. They wouldn’t be satisfied with a <em>fine and you</em>. Least of all if it’s one of these guys —of which I happen to have several among my friends— that look you in the eye and put a hand on your shoulder when asking. They want to know how I’m <em>really</em> doing.</p>
        <p>I used to visit a therapist that always ended the sessions asking me how I was feeling. In this case it was definitely her business. But I never knew what to say. Eventually I learned to just make something up.</p>
        <p>It is not, as I said, that I don’t want to talk about my feelings. I think it’s vital that men do so, and that they —we— nurture their nurturing and caring side.</p>
        <p>At some point, after one of these awkward interactions I set myself to find answers. I went where one goes when longing for counsel and wisdom: Wikipedia.</p>
        <p>Soon enough I landed on <a className="underline underline-offset-2" href="https://en.wikipedia.org/wiki/Emotion_classification">emotion classifications</a> and <a className="underline underline-offset-2" href="https://en.wikipedia.org/wiki/Affect_measures">measures of affect</a>. It is not clear who was the first that tried to come to terms with our soupy emotions by forcing them into a model of drawers or scales. The first account of such a model is as old as writing itself.</p>
        <p>Some models (Hippocrates, Xunzi) favoured drawers: there are only 7 possible feelings! Or 11! Or 4! You can be happy, angry, sad or calm. Others (Plato, Bentham) prefer scales: you can feel pleasure, pain or anything in between. Anywhere between ecstatically happy and inconsolably sad.</p>
        <p>[placeholder: table or illustration]</p>
        <p>Modern classifications look very similar in shape, but they introduce an effort to prove their soundness and predictive power empirically. But how can something as subjective as mental state be externally measured? What kind of predictions could be made? We&apos;ll have to come back to this in the future. Now let&apos;s take a look at some state-of-the-art measures of affect.                           </p>
        <p>                                                        </p>
      </section>
    </>
  );
}
