import Metadata from "../components/seo/Metadata";
import { metaTags } from "../data/metaTags";

const ResumePage = () => {
  return (
    <>
        <Metadata
            title={metaTags.resume.title}
            description={metaTags.resume.description}
            canonicalUrl={metaTags.resume.canonicalUrl}
        />

        <div>
            <h1>Welcome to Resume Page!</h1>
        </div>
    </>
  )
}

export default ResumePage;