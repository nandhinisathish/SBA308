
const CourseInfo = {
    id: 451,
    name: "Introduction to JavaScript"
};

const AssignmentGroup = {
    id: 12345,
    name: "Fundamentals of JavaScript",
    course_id: 451,
    group_weight: 25,
    assignments: [
        {
            id: 1,
            name: "Declare a Variable",
            due_at: "2023-01-25",
            points_possible: 50
        },
        {
            id: 2,
            name: "Write a Function",
            due_at: "2023-02-27",
            points_possible: 150
        },
        {
            id: 3,
            name: "Code the World",
            due_at: "3156-11-15", // Future assignment
            points_possible: 500
        }
    ]
};

const LearnerSubmissions = [
    {
        learner_id: 125,
        assignment_id: 1,
        submission: {
            submitted_at: "2023-01-25",
            score: 47
        }
    },
    {
        learner_id: 125,
        assignment_id: 2,
        submission: {
            submitted_at: "2023-02-12",
            score: 150
        }
    },
    {
        learner_id: 125,
        assignment_id: 3,
        submission: {
            submitted_at: "2023-01-25",
            score: 400
        }
    },
    {
        learner_id: 132,
        assignment_id: 1,
        submission: {
            submitted_at: "2023-01-24",
            score: 39
        }
    },
    {
        learner_id: 132,
        assignment_id: 2,
        submission: {
            submitted_at: "2023-03-07",
            score: 140
        }
    }
];


function getLearnerData(course, assignmentGroup, submissions) {
    try{ 
    // Validate that the assignment group belongs to the course
    if (assignmentGroup.course_id !== course.id) {
        throw new Error("Invalid data: Assignment group does not belong to the specified course.");
    }

    const today = "2025-08-10"; // Using string date for comparison
    const validAssignments = {};

    // Filter valid assignments (not in the future, valid points_possible)
    for (const assignment of assignmentGroup.assignments) {
        const { id, due_at, points_possible } = assignment;

        if (typeof points_possible !== 'number' || points_possible <= 0) {
            console.warn(`Skipping assignment ${id} due to invalid points_possible.`);
            continue;
        }

        if (due_at > today) {
            // Assignment is not yet due — skip it
            continue;
        }

        validAssignments[id] = assignment;
    }

    const learners = {};

    for (const submission of submissions) {
        const { learner_id, assignment_id, submission: sub } = submission;

        // Skip if assignment is not valid
        if (!validAssignments[assignment_id]) continue;

        const assignment = validAssignments[assignment_id];
        const pointsPossible = assignment.points_possible;
        let score = sub.score;

        // Validate score
        if (typeof score !== "number") {
            console.warn(`Invalid score for learner ${learner_id}, assignment ${assignment_id}. Skipping.`);
            continue;
        }

        // Check for late submission using string comparison
        if (sub.submitted_at > assignment.due_at) {
            score -= pointsPossible * 0.1; // apply 10% penalty
            if (score < 0) score = 0;
        }

        const percentage = score / pointsPossible;

        // Initialize learner entry
        if (!learners[learner_id]) {
            learners[learner_id] = {
                id: learner_id,
                totalScore: 0,
                totalPossible: 0,
                assignments: {}
            };
        }

        learners[learner_id].totalScore += score;
        learners[learner_id].totalPossible += pointsPossible;
        learners[learner_id].assignments[assignment_id] = Number(percentage.toFixed(4));
    }

    // Build the result array
    const result = [];

    for (const learnerId in learners) {
        const learner = learners[learnerId];
        const output = {
            id: learner.id,
            avg: learner.totalPossible > 0
                ? Number((learner.totalScore / learner.totalPossible).toFixed(4))
                : 0
        };

        for (const [assignmentId, percent] of Object.entries(learner.assignments)) {
            output[assignmentId] = percent;
        }

        result.push(output);
    }

    return result;
}catch(error){
 console.log(error.message);
}
}



// Run the function
const result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);

console.log(`result : `, result);