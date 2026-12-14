import { useState } from 'react';
import { initialProjects } from './data/initialProjects';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import AddProjectForm from './components/AddProjectForm';
import ProjectList from './components/ProjectList';
import './App.css';

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddProject = (newProject) => {
    setProjects((prev) => [
      { ...newProject, id: Date.now() },
      ...prev,
    ]);
  };

  const handleDeleteProject = (projectId) => {
    setProjects((prev) => prev.filter((project) => project.id !== projectId));
  };

  const filteredProjects = projects.filter((project) => {
    const query = searchQuery.toLowerCase();
    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    );
  });

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <section className="controls-section">
          <AddProjectForm onAddProject={handleAddProject} />
        </section>
        <section className="projects-section" aria-label="Projects">
          <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <ProjectList
            projects={filteredProjects}
            searchQuery={searchQuery}
            onDeleteProject={handleDeleteProject}
          />
        </section>
      </main>
    </div>
  );
}