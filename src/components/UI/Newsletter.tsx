
const Newsletter = () => {
    return (
        <div className="px-12 lg:px-4">
            <h3 className="md:text-center text-myDateColor text-[24px] font-medium">Newlatters</h3>
            <h1 className="md:text-center text-myTextColor dark:text-white mt-12 mb-24 text-[32px] md:text-[48px]">Stories and interviews</h1>
            <p className="md:text-center text-gray-500 dark:text-mydesccColor mb-40">Subscribe to learn about new product features, the latest in technology, solutions, and updates.</p>
            <div className="flex flex-col md:items-center">
                <form className="flex flex-col md:flex-row gap-16"> 
                    <input type="email" name="email" id="em" placeholder="Enter your email" className="max-w-326 md:w-360 h-48 rounded-lg border border-gray-500 bg-white placeholder:text-[16px] placeholder:py-12 placeholder:ps-16 placeholder:text-gray-500"/>
                    <input type="submit" value="Subscribe" className="text-white w-118 h-48 text-[16px] font-medium bg-myDateColor rounded-lg cursor-pointer" />
                </form>
                <p className="text-gray-500 dark:text-mydesccColor text-[14px] font-normal mt-8">We care about your data in our <span className="border-b border-gray-500 dark:border-mydesccColor">privacy policy</span></p>
            </div>
        </div>
    )
}

export default Newsletter