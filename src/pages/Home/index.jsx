import { HeaderHandler } from '../../components/Header';
// import { Footer } from '../../components/Footer';
// import { HeaderBig } from '../../components/HeaderBig';
// import { SplitView } from '../../components/SplitView';
import './style.scss'

// import backgroundImage from "../../assets/cat.avif";
import huskys from "../../assets/huskys.jpg";
import { ProductGrid } from '../../components/ProductGrid';
import { ProductDetail } from '../../components/ProductDetail';
import { Admin } from '../../components/Admin/index.jsx';
// import { ImageSlider } from '../../components/ImageSlider';

let userName = 'User';

const images = [
    "https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/4091975/pexels-photo-4091975.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  ];

// const SliderData = [
//     {
//       image: backgroundImage,
//       alt: 'Home'
//     },
//     {
//       image: huskys,
//       alt: 'Contact'
//     },
//     {
//       image: backgroundImage,
//       alt: 'Internet'
//     },
//     {
//       image: huskys,
//       alt: 'Internet 2'
//     },
//     {
//       image: backgroundImage,
//       alt: 'Jobs'
//     },
//     {
//       image: huskys,
//       alt: 'News'
//     },
//     {
//       image: backgroundImage,
//       alt: 'Speed'
//     },
//     {
//       image: huskys,
//       alt: 'Waerme'
//     },
//   ];

export function Home() {
    return (
        <>
            <HeaderHandler />
            <Admin />
        <ProductDetail />
            <ProductGrid />

            {/* <HeaderBig
                title="Welcome to the"
                subtitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum."
                backgroundImage={backgroundImage}
            />

            <div className=''>
                <h1>Welcome back, {userName}!</h1>
            </div>
            <HeaderSlider />
            <ImageSlider slides={SliderData} /> */}
            
            {/* <SplitView
                displayImageLeft={true}
                title="Split View Example"
                text={
                    <>
                        <br />
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.
                        </p>
                        <br />
                        <ul>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                        </ul>
                        <br />
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.
                        </p>
                    </>
                }
                linkText="See full article"
                backgroundImage={backgroundImage}
            />
            <SplitView
                displayImageLeft={false}
                title="Split View Example"
                text={
                    <>
                        <br />
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.
                        </p>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.
                        </p>
                        <br />
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.
                        </p>
                        <ul>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                        </ul>
                    </>
                }
                linkText="Learn more"
                backgroundImage={backgroundImage}
            />
            <SplitView
                displayImageLeft={true}
                title="Split View Example"
                text={
                    <>
                        <br />
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.
                        </p>
                        <br />
                        <ul>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                            <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                        </ul>
                        <br />
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.
                        </p>
                    </>
                }
                linkText="See full article"
                backgroundImage={backgroundImage}
                /> */}
            
            {/* <Footer />  */}
        </>

    )
}
