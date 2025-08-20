import './BannerContent.sass';

export const BannerContent = ({ background, popular, content }) => {
    return (
        <div className='banner_content'>
            <img
                loading='lazy'
                src={background}
                className='banner_content-image'
                alt="background"
            />
            <div className="banner_content-popular">
                {popular}
            </div>

            <div className="banner_content__content">
                <div className='banner-box'>
                    <h1 className="banner_content__content-name">{content?.name}</h1>
                    <p className="banner_content__content-description">{content?.description}</p>
                    <button className="banner_content__content-btn">Shop now</button>
                </div>
                <div className='banner-box'>
                    {content?.images?.map((item, i) => {
                        return <img className='banner-box-image' src={item} key={i} alt="image" />
                    })}
                </div>
            </div>
        </div>
    )
}
