// Projects.jsx
import React from 'react'

export default function Projects() {
  const projects = [
    {
      name: 'Project Alpha',
      description: 'A web app for managing tasks',
      techStack: ['React', 'Node.js', 'MongoDB']
    },
    {
      name: 'Project Beta',
      description: 'Mobile app for fitness tracking',
      techStack: ['React Native', 'Firebase', 'Redux']
    },
    {
      name: 'Project Gamma',
      description: '3D visualization tool',
      techStack: ['Three.js', 'React', 'Vite']
    },
    {
      name: 'Project Delta',
      description: 'E-commerce website',
      techStack: ['Next.js', 'Stripe API', 'PostgreSQL']
    },
    {
      name: 'Project Epsilon',
      description: 'Real-time chat application',
      techStack: ['Socket.io', 'Express', 'React']
    },
  ]

  return (
  <section
    id="projects"
    style={{
      padding: '6rem 1rem',
      color: 'white',
      background: "url('/1Stars.svg')",
      backgroundSize: 'cover',
    }}
  >
    <div style={{ marginLeft: '4em' }}>
      <h2>Projects</h2>
      {projects.map((p, i) => (
        <div key={i} style={{ marginBottom: '2rem' }}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>
            <strong>Tech Stack:</strong> {p.techStack.join(', ')}
          </p>
        </div>
      ))}
    </div>
  </section>
)

}
