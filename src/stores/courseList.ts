import { defineStore } from 'pinia'
import type { ActionResult, CourseEnrolment } from '@/typing/demo';
import { courses, getCourseById, type Course } from '@/data/courses';
import { useDemoStore } from '@/stores/demo';

interface courseInfo extends Course {
    isChoosen: boolean,
}

interface State {
    choosenId: string,
    // ANSWERS OF THE REGISTRATION FORM, THEY ARE NOT SAVED ANYWHERE
    draft: {
        name: string,
        age: string,
        occupation: string,
        purpose: string,
    },
}

const createDraft = (): State['draft'] => ({ name: '', age: '', occupation: '', purpose: '' });

export const useCoursesList = defineStore('coursesList', {
    state: (): State => ({
        choosenId: 'web3Developer',
        draft: createDraft(),
    }),
    getters: {
        choosenCourse: (state): Course | undefined => getCourseById(state.choosenId),
        enrolments: (): { course: Course, data: CourseEnrolment }[] => {
            return useDemoStore().enrolments.flatMap(data => {
                const course = getCourseById(data.courseId);
                return course ? [{ course, data }] : [];
            });
        },
    },
    actions: {
        setIsChoosen(id: string): void {
            if (getCourseById(id)) this.choosenId = id;
        },

        getCourseListByName(courseName: string): courseInfo[] {
            return courses
                .filter(item => item.courseName.toLowerCase().includes(courseName.trim().toLowerCase()))
                .map(item => ({ ...item, isChoosen: item.id === this.choosenId }));
        },

        getEnrolment(courseId: string): CourseEnrolment | undefined {
            return useDemoStore().enrolments.find(item => item.courseId === courseId);
        },

        // NULL IF THE STEP IS FILLED CORRECTLY
        getStepError(step: number): string | null {
            const { name, age, occupation, purpose } = this.draft;

            if (step === 1) {
                if (!getCourseById(this.choosenId)) return 'Choose a course.';
                if (this.getEnrolment(this.choosenId)) return 'You are already enrolled in this course.';
            }
            if (step === 2) {
                if (name.trim().length < 2) return 'Enter a name with at least two characters.';
                if (!/^\d{1,3}$/.test(age.trim()) || Number(age) < 10 || Number(age) > 120) return 'Enter an age between 10 and 120.';
                if (!occupation.trim()) return 'Enter an occupation.';
            }
            if (step === 3 && purpose.trim().length < 3) return 'Tell us about your purpose.';
            return null;
        },

        // THE FIRST STEP THAT STILL HAS TO BE COMPLETED BEFORE THE GIVEN ONE
        getAllowedStep(step: number): number {
            for (let i = 1; i < step; i++) {
                if (this.getStepError(i)) return i;
            }
            return step;
        },

        enrol(): ActionResult {
            for (let i = 1; i <= 3; i++) {
                const error = this.getStepError(i);
                if (error) return { ok: false, message: error };
            }

            const course = getCourseById(this.choosenId) as Course;
            useDemoStore().enrolments.push({ courseId: course.id, date: Date.now(), progress: 0 });
            this.draft = createDraft();
            return { ok: true, message: `You are enrolled in ${course.courseName}.` };
        },

        // MARK ONE MORE LESSON AS FINISHED
        completeLesson(courseId: string): ActionResult {
            const enrolment = this.getEnrolment(courseId);
            const course = getCourseById(courseId);

            if (!enrolment || !course) return { ok: false, message: 'Enrol in the course first.' };
            if (enrolment.progress >= 100) return { ok: false, message: 'The course is already finished.' };

            const finished = Math.round(enrolment.progress / 100 * course.lessons) + 1;
            enrolment.progress = Math.min(100, Math.round(finished / course.lessons * 100));
            return { ok: true, message: enrolment.progress === 100 ? 'The course is finished.' : 'Progress is saved.' };
        }
    },
});
