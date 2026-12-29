import { useState } from "react";
import "./LearningProgress.css";



const courses = [
  {
    id: 1,
    title: 'Space Science',
    category: 'Science',
    progress: 75,
    lessons: '6/8',
    status: 'In Progress'
  },
  {
    id: 2,
    title: 'Astronomy Basics',
    category: 'Astronomy',
    progress: 100,
    lessons: '5/5',
    status: 'Completed'
  },
  {
    id: 3,
    title: 'Solar System',
    category: 'Science',
    progress: 40,
    lessons: '2/5',
    status: 'In Progress'
  }
];

const achievements = [
  { id: 1, title: 'First Step', icon: '🏆' },
  { id: 2, title: 'Explorer', icon: '🚀' },
  { id: 3, title: 'Star Learner', icon: '🌟' }
];


const LearningProgress = () => {

  const [activeFilter, setActiveFilter] = useState("All");

  const filteredCourses = courses.filter(course => {
    if (activeFilter === "All") return true;
    return course.status === activeFilter;


  }
  );

  return (
    <main className="learning-page">
      <section className='learning-hero'>
        <span className="hero-tag">YOUR LEARNING SPACE</span>
        <h1>Learning <span>Progress</span></h1>
        <p>Keep exploring, keep learning...
          The universe is full of knowledge!
        </p>
      </section>

      <section className='learning-task'>

        <div className="task-card">
          <h2>12</h2>
          <p>Lessons Completed</p>
        </div>
        <div className="task-card">
          <h2>75%</h2>
          <p>Overall Progress</p>
        </div>
        <div className="task-card">
          <h2>8</h2>
          <p>Achievements</p>
        </div>

      </section>

      <section className="learning-achievements">
        <div className="section-heading">
          <h2>Your Achievements</h2>
          <button className="view-all">View All</button>
        </div>
        <div className='learning-badge'>

          {achievements.map(item => (
            <div className="badge-card" key={item.id}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="learning-journey">
        <div className="journey-heading">
          <h2>Your Learning <span>Journey</span></h2>

          <div className="filter-buttons">
            {['All', 'In Progress', 'Completed'].map(filter => (
              <button key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            )

            )}
          </div>

        </div>
        <div className="learning-cards">
          {filteredCourses.map(course => (
            <article className="course-card" key={course.id}>
              <span>{course.category}</span>
              <h3>{course.title}</h3>

              <div className="progress-info">
                <p>{course.lessons} Lessons</p>
                <p>{course.progress}%</p>
              </div>

              <div className="progress-bar" role="progressbar" aria-valuenow={course.progress}
                aria-valuemin="0" aria-valuemax="100">

                <div className="progress-fill" style={{ width: `${course.progress}%` }}>

                </div>
              </div>

              <p className="course-status">
                {course.status}
              </p>

            </article>
          ))}
        </div>
      </section>

      <section className="learning-thought">
        <h2>Today's Thought ✨</h2>
        <p>
          "The more you explore, the more you discover."
        </p>
      </section>
      <section className="explore-more">
        <h2>Ready for your next adventure?</h2>
        <p>
          Discover new topics and continue your learning journey.
        </p>
        <button>Explore More</button>
      </section>
    </main>
  )
}

export default LearningProgress