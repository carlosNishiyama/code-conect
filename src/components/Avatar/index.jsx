import Image from "next/image"
import './avatar.css'
export const Avatar = ({ name, imagSrc }) => {
    return (
    <>
        <div className="avatar">
            <Image src={imagSrc}
                width={32}
                height={32}
                alt={`Avatar do(a) ${name}`} />
        </div>
        <div>
            @{name}
        </div>
    </>)
}