import logo from '../../assets/logo.png'

function Footer (){
    return(
        <>
            <section className='pt-[70px] lg:pt-[150px]'>
                <div className="container pb-[50px] px-4 2xl:px-0">
                    <div className="lg:flex lg:gap-[50px] xl:gap-[100px] 2xl:gap-[131px]">
                        <div className="w-full md:w-[80%] lg:w-[356px] pb-10 lg:pb-0">
                            <img src={logo} alt="" />
                            <p className='font-inter text-[#7B7B7B] text-[16px] font-normal leading-[26px] pt-[30px]'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                        </div>
                        <div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 lg:gap-[30px] xl:gap-[100px] 2xl:gap-[131px] gap-y-6 lg:gap-y-0'>
                            <div className="w-[72px]">
                                <h3 className='font-inter text-[20px] font-semibold text-[#151515] pb-2.5'>About</h3>
                                <div className='flex flex-col'>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>About Us</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Features</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>News</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Careers</a>
                                </div>
                            </div>
                            <div className="w-[121px]">
                                <h3 className='font-inter text-[20px] font-semibold text-[#151515] pb-2.5'>Company</h3>
                                <div className='flex flex-col'>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Our Team</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Partner With Us</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>FAQ</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Blog</a>
                                </div>
                            </div>
                            <div className="w-[118px]">
                                <h3 className='font-inter text-[20px] font-semibold text-[#151515] pb-2.5'>Support</h3>
                                <div className='flex flex-col'>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>About</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Support Center</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Feedback</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Contact Us</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>Accesbility</a>
                                </div>
                            </div>
                            <div className="w-[122px]">
                                <h3 className='font-inter text-[20px] font-semibold text-[#151515] pb-2.5'>Get in touch</h3>
                                <div className='flex flex-col'>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>info@gmail.com</a>
                                    <a href="" className='font-inter text-[16px] text-[#7B7B7B] font-normal leading-[26px] pb-4'>+88 0121 0212</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container py-[33px] border-t border-[#E8E8E8]">
                    <p className='font-inter text-[#D0D0D0] text-[16px] font-normal leading-[26px] text-center'>All credit goes to @agency.com</p>
                </div>
            </section>
        </>
    )
}

export default Footer