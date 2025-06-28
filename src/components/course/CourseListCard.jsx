import CourseItem from "./CourseItem.jsx";
import Card from "../Card.jsx";

export default function CourseListCard({items}) {
    const [course1, course2, course3] = items;

    // style={{background: "black", color: "white"}}
    return (
        <Card title='강의 목록'>
            <div className="courses">
                <CourseItem {...course1} />
                <CourseItem {...course2} />
                <CourseItem {...course3} />
            </div>
        </Card>
    );
}