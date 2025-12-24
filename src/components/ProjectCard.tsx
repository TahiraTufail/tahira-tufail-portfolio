
interface ProjectCardProps {
    title: string;
    description: string;
    imgUrl: string;
}

export const ProjectCard = ({ title, description, imgUrl }: ProjectCardProps) => {
    return (
        <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="proj-imgbx">
                <img src={imgUrl} alt={title} />
                <div className="proj-txtx">
                    <h4>{title}</h4>
                    <span>{description}</span>
                </div>
            </div>
        </div>
    )
}
