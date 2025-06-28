import CourseItem from "./CourseItem.jsx";

export default function CourseListCard({items}) {
    const [course1, course2, course3] = items;

    return (<div className="card" style={{background: "black", color: "white"}}>
        <div className="card__header">강의 목록</div>
        <div className="card__body">
            <div className="courses">
                <CourseItem {...course1} />
                <CourseItem {...course2} />
                <CourseItem {...course3} />
            </div>
        </div>
    </div>)
}