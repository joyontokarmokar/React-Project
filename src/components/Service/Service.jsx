import icon1 from '../../assets/icon1.png'
import icon2 from '../../assets/icon2.png'
import icon3 from '../../assets/icon3.png'
import icon4 from '../../assets/icon4.png'
import icon5 from '../../assets/icon5.png'
import icon6 from '../../assets/icon6.png'

function Service(){
    return (
        <>
            <section className="pb-[103px]">
                <div className="container px-4 xl:px-0">
                    <div className="max-w-[610px] mx-auto text-center pb-[50px]">
                        <h2 className="font-inter text-[#151515] text-[32px] lg:text-[45px] font-bold pb-5">Our Provided Services</h2>
                        <p className="font-inter text-[#737373] text-[16px] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-2 gap-x-6 gap-y-6">
                        <div className="service-item hover:shadow-service rounded-[20px] text-center pt-[47px] lg:pt-20 pb-[47px] px-7 md:px-10 lg:px-[49px]">
                            <img src={icon1} className='mx-auto lg:pb-4 xl:pb-4' alt="" />
                            <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-[40px], pb-[20px],'>Web Design</h3>
                            <p className='font-inter text-[16px] font-normal text-[#737373]
                            leading-[26px] pr-[15px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                        </div>
                        <div className="service-item hover:shadow-service rounded-[20px] text-center pt-[47px] lg:pt-20 pb-[47px] px-7 lg:px-10">
                            <img src={icon2} className='mx-auto lg:pb-4 xl:pb-4' alt="" />
                            <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-[40px], pb-[20px],'>UI/UX Design</h3>
                            <p className='font-inter text-[16px] font-normal text-[#737373]
                            leading-[26px] pr-[15px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomized words which don't look.</p>
                        </div>
                        <div className="service-item hover:shadow-service rounded-[20px] text-center pt-[47px] lg:pt-20 pb-[47px] px-7 md:px-10 lg:px-[49px]">
                            <img src={icon3} className='mx-auto lg:pb-4 xl:pb-4' alt="" />
                            <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-[40px], pb-[20px],'>Web Development</h3>
                            <p className='font-inter text-[16px] font-normal text-[#737373]
                            leading-[26px] pr-[15px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomized words which don't look.</p>
                        </div>
                        <div className="service-item hover:shadow-service rounded-[20px] text-center pt-[47px] lg:pt-20 pb-[47px] px-7 md:px-10 lg:px-[49px]">
                            <img src={icon4} className='mx-auto lg:pb-4 xl:pb-4' alt="" />
                            <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-[40px], pb-[20px],'>Motion Graphics</h3>
                            <p className='font-inter text-[16px] font-normal text-[#737373]
                            leading-[26px] pr-[15px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomize words which don't look.</p>
                        </div>
                        <div className="service-item hover:shadow-service rounded-[20px] text-center pt-[47px] lg:pt-20 pb-[47px] px-7 md:px-10 lg:px-[49px]">
                            <img src={icon5} className='mx-auto lg:pb-4 xl:pb-4' alt="" />
                            <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-[40px], pb-[20px],'>3D Animation</h3>
                            <p className='font-inter text-[16px] font-normal text-[#737373]
                            leading-[26px] pr-[15px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomizer words which don't look.</p>
                        </div>
                        <div className="service-item hover:shadow-service rounded-[20px] text-center pt-[47px] lg:pt-20 pb-[47px] px-7 md:px-10 lg:px-[49px]">
                            <img src={icon6} className='mx-auto lg:pb-4 xl:pb-4' alt="" />
                            <h3 className='font-inter text-[25px] text-[#151515] font-bold pt-[40px], pb-[20px],'>Digital Marketing</h3>
                            <p className='font-inter text-[16px] font-normal text-[#737373]
                            leading-[26px] pr-[15px]'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomizes words which don't look.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Service