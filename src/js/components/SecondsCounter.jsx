import React from "react";

function SimpleCounter(props) {
    return (
        <div className="counter">
            <div className="calendar">
                <span className="fa-solid fa-clock"></span>
            </div>
            <div className="four">{props.digitFour % 10}</div>
            <div className="three">{props.digitThree % 10}</div>
            <div className="two">{props.digitTwo % 10}</div>
            <div className="one">{props.digitOne % 10}</div>
        </div>
    );
}

export default SimpleCounter