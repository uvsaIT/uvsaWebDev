import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { policyItems } from "@/data/policies";

const Policies = () => {
	return (
		<section className='flex items-center justify-center pb-[5rem]'>
			<div className='flex flex-col items-center justify-center max-w-[1000px]'>
				<h1 className='font-bona-nova-sc font-bold text-[96px] text-[#9C0400] mb-2'>
					POLICIES
				</h1>
				<h2 className='font-bona-nova-sc font-bold text-[40px] text-[#587432] mb-1'>
					Policy Scope
				</h2>
				<p className='text-center'>
					UVSA requires all officers, directors, general staff, and
					ICC representatives, to abide by the bylaws and policies set
					forth below. Personnel are collectively referred to
					as volunteer staff as no individual in the organization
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
					className='w-full mt-[3rem] mb-[8rem]'
				>
					{policyItems.map((pol, index) => (
						<AccordionItem value={`item-${index}`} key={index}>
							<AccordionTrigger className='text-[24px] text-[#364E63] font-bold'>
								{pol.title}
							</AccordionTrigger>
							<AccordionContent className='text-[20px] p-6'>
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
