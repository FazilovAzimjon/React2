
const About = ({ name, nav, surname, hello, poter }) => {
    return (
        <div className="lg:flex gap-5 hidden ">
            <p>{name}</p>
            <p>{nav}</p>
            <p>{surname}</p>
            <p>{hello}</p>
            <p>{poter}</p>
        </div>
    )
}
export default About