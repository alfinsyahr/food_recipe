import Image from 'next/image';
import { AiOutlineUser } from 'react-icons/ai';
import { RxExit } from 'react-icons/rx';
import Button from '../../components/button';
import CardFeatured from '../../components/CardFeatured';

export default function Home() {
  return (
    <main>
      {/* Section 1 */}
      <section>
        <header className='h-full px-[24px] py-[15px]'>
          <div className='flex items-center gap-2 '>
            <div className=' flex items-center gap-2 w-4/6 text-[25px] text-green-500 font-semibold justify-beetwen'>
              <Image src='/images/logo.png' alt='logo' width={40} height={40} />
              RecipeSphere
            </div>
            <nav className='w-3/6'>
              <ul className='flex items-center justify-center gap-6 cursor-pointer '>
                <li className='hover:underline transition-transform duration-200 hover:scale-105'>
                  Home
                </li>
                <li className='hover:underline transition-transform duration-200 hover:scale-105'>
                  Search
                </li>
                <li className='hover:underline transition-transform duration-200 hover:scale-105'>
                  Friends
                </li>
              </ul>
            </nav>
            <div className='w-3/6 items-center justify-beetwen'>
              <input
                type='text'
                placeholder='Search...'
                style={{
                  padding: '5px 10px',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  width: '250px',
                }}
                className='transition-transform duration-200 hover:scale-105'
              />
            </div>
            <div className='flex gap-2 items-center justify-beetwen w-1/6 cursor-pointer transition-transform duration-200 hover:scale-105'>
              <AiOutlineUser size={20} />
              <p className='hover:underline'>Profile</p>
            </div>
            <div className='flex gap-2 items-center justify-beetwen w-1/6 cursor-pointer transition-transform duration-200 hover:scale-105'>
              <RxExit size={20} color='red' />
              <p className='hover:underline'>Logout</p>
            </div>
          </div>
        </header>
      </section>
      <div className='border-b border-gray-300' />
      {/* section 2 */}
      <section>
        <div className='h-[650px]'>
          <div className='flex gap-4 px-[128px] py-[96px]'>
            <div className='flex justify-beetwen items-center gap-2 w-1/2 py-[50px]'>
              <div className='flex flex-col text-[48px]'>
                <h1 className='font-montserrat font-bold'>
                  Discover Your Next <b /> Culinary Adventure
                </h1>
                <p className='text-[18px] mt-[26px]'>
                  Explore thousands of recipes from around the world. Find
                  inspiration, share your creations, and connect with fellow
                  food enthusiasts.
                </p>
                <div className='width-[177px] h-[40px] mt-[26px]'>
                  <Button text='Explore Recipes' />
                </div>
              </div>
            </div>
            <div className='transition-transform duration-200 hover:scale-105'>
              <Image
                src='/images/pasta1.jpg'
                alt='pasta'
                width={550}
                height={500}
                style={{ borderRadius: '20px' }}
              />
            </div>
          </div>
        </div>
      </section>
      {/* Section 3 */}
      <div className='h-[728px]'>
        <div className='mx-[60px] h-[685px] rounded-lg bg-gray-200'>
          <div className='flex px-[400px] py-[50px] items-center justify-center'>
            <h1 className='font-montserrat font-bold text-[36px] '>
              Featured Recipes
            </h1>
          </div>
          <div className='flex mx-[40px] gap-6 '>
            <CardFeatured
              imgsrc='/images/featured1.jpg'
              category='Italian'
              title='Classic Lasagna'
              description='A timeless Italian comfort food, layered with rich meat sauce, creamy béchamel, and melted mozzarella.'
            />
            <CardFeatured
              imgsrc='/images/featured2.jpg'
              category='Asian'
              title='Spicy Thai Green Curry'
              description='An aromatic and spicy green curry with tender chicken, bamboo shoots, and basil, perfect with jasmine rice.'
            />
            <CardFeatured
              imgsrc='/images/featured3.jpg'
              category='Seafood'
              title='Garlic Roasted Salmon'
              description='Flaky salmon fillets roasted to perfection with a fragrant blend of garlic and fresh herbs.'
            />
            <CardFeatured
              imgsrc='/images/featured4.jpg'
              category='Mexican'
              title='Crispy Fish Tacos'
              description='Light and crispy battered fish served in warm tortillas with a zesty cabbage slaw and a creamy sauce.'
            />
          </div>
        </div>
      </div>
    </main>
  );
}
