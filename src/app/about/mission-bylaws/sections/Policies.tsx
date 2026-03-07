import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { policyItems } from "@/data/policies";

const Policies = () => {
	return (
		<section className='flex items-center justify-center pb-[5rem] px-4'>
			<div className='flex flex-col items-center justify-center max-w-[1000px] w-full'>
				<h1 className='font-bona-nova-sc font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[96px] text-[#9C0400] mb-2 text-center'>
					POLICIES
				</h1>
				<h2 className='font-bona-nova-sc font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#587432] mb-1 text-center'>
					Policy Scope
				</h2>
				<p className='text-center text-sm sm:text-base md:text-lg'>
					UVSA requires all officers, directors, general staff, and
					ICC representatives, to abide by the bylaws and policies set
					forth below. Personnel are collectively referred to
					as volunteer staff as no individual in the organization
					receives compensation for their volunteer time. For the
					purposes of our bylaws and policies, the following terms are
					used interchangeably: staff, volunteer staff, volunteer, and
					members. Day-of volunteers, that is, individuals who
					volunteer for a few hours at a specific event, are subject
					to separate requirements.
				</p>
				<Accordion
					type='single'
					collapsible
					className='w-full mt-8 md:mt-12 mb-16 md:mb-32'
				>
					{policyItems.map((pol, index) => (
						<AccordionItem value={`item-${index}`} key={index}>
							<AccordionTrigger className='text-base sm:text-lg md:text-xl lg:text-2xl text-[#364E63] font-bold text-left'>
								{pol.title}
							</AccordionTrigger>
							<AccordionContent className='text-sm sm:text-base md:text-lg p-4 md:p-6'>
								{pol.content}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	);
};

export default Policies;
