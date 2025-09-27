import Metadata from "../components/seo/Metadata";
import { metaTags } from "../data/metaTags";

const HomePage = () => {
    return (
        <>
            <Metadata 
                title={metaTags.home.title}
                description={metaTags.home.description}
                canonicalUrl={metaTags.home.canonicalUrl}
            />

            <div>
                <h1>Welcome to the HomePage.</h1>
            </div>
        </>
    )
}

export default HomePage;