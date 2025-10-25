import React from 'react';
import './TeamSection.css';
import MagicBento from './MagicBento';

const TeamSection = () => {
  const teamMembers = [
    {
      title: "Individual Counselling",
      description: "Individual counselling provides a private and supportive environment where clients can explore personal challenges and their feelings. It is tailored to help individuals understand themselves better, resolve conflicts, and promote personal growth and healing.",
      link: "#",
    },
    {
      title: "Marriage & Couples Counselling",
      description: "Relationship Counseling provides a space for partners to explore relationship challenges and enhance communication with the help of a skilled therapist. It's designed to strengthen bonds, resolve conflicts, and foster a deeper understanding between partners.",
      link: "#",
    },
    {
      title: "Family Counselling",
      description: "Our Family counselling services uses Emotionally Focused Family Therapy (EFFT) to strengthen bonds, enhance attachment, and foster harmony within the family unit. This approach helps families manage conflict and build deeper emotional connection.",
      link: "#",
    },
    {
      title: "LGBTQIA+ Counselling",
      description: "Our LGBTQIA+ counselling services offer a supportive environment tailored to explore issues of identity, relationships, and acceptance, empowering individuals and families within the community to achieve personal growth and well-being.",
      link: "#",
    },
    {
      title: "Addiction Counselling",
      description: "For addiction counselling, we focus on understanding and overcoming specific dependencies such as alcohol, drugs, and behavioural addictions, guiding individuals through recovery to achieve sustained freedom from addiction.",
      link: "#",
    },
  ];

  return (
    <section className="team-section">
      <h2>Hope and Noticeable Change: Delivered with Empathy, Powered by Science</h2>
      <div className="team-container">
        {teamMembers.map((member, index) => (
          <MagicBento
            key={index}
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="132, 0, 255"
          >
            <div className="team-card">
              <h3>{member.title}</h3>
              <p>{member.description}</p>
              <a href={member.link} className="read-more-button">Read More</a>
            </div>
          </MagicBento>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
