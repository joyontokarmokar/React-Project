import whychoose from '../../assets/whychoose.jpg'
import why1 from '../../assets/why1.png'
import why2 from '../../assets/why2.png'
import why3 from '../../assets/why3.png'
import why4 from '../../assets/why4.png'

function WhyChoos(){
    return(
        <>
            <section className="pt-[70px] lg:pt-[150px]">
                <div className="container px-4 2xl:px-0">
                    <div className="max-w-[802px] mx-auto text-center pb-[70px] lg:pb-[130px]">
                        <h2 className="font-inter text-[#151515] text-[35px] lg:text-[45px] font-bold pb-5 lg:px-[135px]">Why You Should Choose Agency</h2>
                        <p className="font-inter text-[#737373] text-[14px] lg:text-[16px] font-normal leading-[26px]">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                    </div>
                    <div className="lg:flex gap-[105px] justify-between">
                        <div className="sm:w-full max-w-[791px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-6 lg:gap-x-[103px] gap-y-[65px] justify-items-center">
                            <div className='justify-items-center'>
                                <img src={why1} alt="" />
                                <h3 className='pt-5 font-inter text-[25px] text-[#151515] font-bold'>Innovative Ideas</h3>
                                <p className='pr-10 sm:pr-5 pl-10 sm:pl-5 lg:pr-0 lg:pl-0 pt-[10px]font-inter text-[#737373] text-[16px] font-normal leading-[26px] text-center'>Because each project is different, we adapt to your business model.</p>
                            </div>
                            <div className='justify-items-center'>
                                <img src={why2} alt="" />
                                <h3 className='pt-5 font-inter text-[25px] text-[#151515] font-bold'>Innovative Ideas</h3>
                                <p className='pr-10 sm:pr-5 pl-10 sm:pl-5 lg:pr-0 lg:pl-0 pt-[10px]font-inter text-[#737373] text-[16px] font-normal leading-[26px] text-center'>Because each project is different, we adapt to your business model.</p>
                            </div>
                            <div className='justify-items-center'>
                                <img src={why3} alt="" />
                                <h3 className='pt-5 font-inter text-[25px] text-[#151515] font-bold'>Dedicated Support</h3>
                                <p className='pr-10 sm:pr-5 pl-10 sm:pl-5 lg:pr-0 lg:pl-0 pt-[10px]font-inter text-[#737373] text-[16px] font-normal leading-[26px] text-center'>Because each project is different, we adapt to your business model.</p>
                            </div>
                            <div className='justify-items-center'>
                                <img src={why4} alt="" />
                                <h3 className='pt-5 font-inter text-[25px] text-[#151515] font-bold'>Dedicated Support</h3>
                                <p className='pr-10 sm:pr-5 pl-10 sm:pl-5 lg:pr-0 lg:pl-0 pt-[10px]font-inter text-[#737373] text-[16px] font-normal leading-[26px] text-center'>Because each project is different, we adapt to your business model.</p>
                            </div>
                        </div>
                        <div className="sm:mx-auto max-w-[425px] pt-[50px]">
                            <img src={whychoose} alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default WhyChoos