import WorkoutCard from "./WorkoutCard";

const workouts = [
  {
    id: 1,
    name: "Upper Body",
    duration: "45 min",
    calories: "420 kcal",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
  },
  {
    id: 2,
    name: "Leg Day",
    duration: "60 min",
    calories: "560 kcal",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
  },
  {
    id: 3,
    name: "Cardio Blast",
    duration: "30 min",
    calories: "350 kcal",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
  },
];

const WorkoutGrid = () => {
  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
      {workouts.map((workout) => (
        <WorkoutCard key={workout.id} workout={workout} />
      ))}
    </div>
  );
};

export default WorkoutGrid;