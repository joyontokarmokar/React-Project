import work1 from '../../assets/work1.png'
import work2 from '../../assets/work2.png'
import work3 from '../../assets/work3.png'
import work4 from '../../assets/work4.png'
import work5 from '../../assets/work5.png'
import work6 from '../../assets/work6.png'
function Work(){
    return(
        <>
            <section className="bg-[#F3F3F3] py-[70px] lg:py-[150px]">
                <div className="container px-4 2xl:px-0">
                    <div className="max-w-[610px] mx-auto text-center pb-[70px] lg:pb-[106px]">
                        <h2 className="font-inter text-[#151515] text-[32px] lg:text-[45px] font-bold pb-5">Our Recent Work</h2>
                        <p className="font-inter text-[#737373] text-[16px] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-[#FFFFFF] rounded-[20px]">
                            <img src={work1} className='w-full rounded-[20px]' alt="" />
                            <div className='py-[30px] px-[42px] sm:px-5 text-center'>
                                <h3 className='font-inter text-[20px] text-[#151515] font-bold pb-2.5'>Task Management App</h3>
                                <p className='font-inter text-[#737373] text-[16px] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                            </div>
                        </div>
                        <div className="bg-[#FFFFFF] rounded-[20px]">
                            <img src={work2} className='w-full rounded-[20px]' alt="" />
                            <div className='py-[30px] px-[42px] sm:px-5 text-center'>
                                <h3 className='font-inter text-[20px] text-[#151515] font-bold pb-2.5'>Saas Landing Page Design</h3>
                                <p className='font-inter text-[#737373] text-[16px] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                            </div>
                        </div>
                        <div className="bg-[#FFFFFF] rounded-[20px]">
                            <img src={work3} className='w-full rounded-[20px]' alt="" />
                            <div className='py-[30px] px-[42px] sm:px-5 text-center'>
                                <h3 className='font-inter text-[20px] text-[#151515] font-bold pb-2.5'>App Design</h3>
                                <p className='font-inter text-[#737373] text-[16px] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                            </div>
                        </div>
                        <div className="bg-[#FFFFFF] rounded-[20px]">
                            <img src={work4} className='w-full rounded-[20px]' alt="" />
                            <div className='py-[30px] px-[42px] sm:px-5 text-center'>
                                <h3 className='font-inter text-[20px] text-[#151515] font-bold pb-2.5'>Landing Page Design</h3>
                                <p className='font-inter text-[#737373] text-[16px] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                            </div>
                        </div>
                        <div className="bg-[#FFFFFF] rounded-[20px]">
                            <img src={work5} className='w-full rounded-[20px]' alt="" />
                            <div className='py-[30px] px-[42px] sm:px-5 text-center'>
                                <h3 className='font-inter text-[20px] text-[#151515] font-bold pb-2.5'>Dashboard Design</h3>
                                <p className='font-inter text-[#737373] text-[16px] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                            </div>
                        </div>
                        <div className="bg-[#FFFFFF] rounded-[20px]">
                            <img src={work6} className='w-full rounded-[20px]' alt="" />
                            <div className='py-[30px] px-[42px] sm:px-5 text-center'>
                                <h3 className='font-inter text-[20px] text-[#151515] font-bold pb-2.5'>Web App Design</h3>
                                <p className='font-inter text-[#737373] text-[16px] font-normal leading-[26px]'>This is a task management application that can help you be more </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Work