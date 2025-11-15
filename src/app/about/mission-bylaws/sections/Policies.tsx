import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

const policyItems = [
	{
		title: "General Expectations",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Code of Conduct",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Unlawful Discrimination & Harassment Policy",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Whistleblower Protection",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Confidentiality Agreement",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Signatories Agreement",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Cash Handling Personal Liability Policy",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Non-Profit Tax ID Usage Policy",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "Interaction with Minors",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
	{
		title: "COVID-19 Vaccinations",
		description:
			"Lorem ipsum dolor sit amet consectetur adipiscing elit. Tempus leo eu aenean sed diam urna tempor. Ut hendrerit semper vel class aptent taciti sociosqu. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Vestibulum fusce dictum risus blandit quis suspendisse aliquet. Ligula congue sollicitudin erat viverra ac tincidunt nam. Nullam volutpat porttitor ullamcorper rutrum gravida cras eleifend. Accumsan maecenas potenti ultricies habitant morbi senectus netus. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Urna tempor pulvinar vivamus fringilla lacus nec metus. Taciti sociosqu ad litora torquent per conubia nostra. Eros lobortis nulla molestie mattis scelerisque maximus eget. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Tincidunt nam porta elementum a enim euismod quam. Cras eleifend turpis fames primis vulputate ornare sagittis. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Vitae pellentesque sem placerat in id cursus mi. Nec metus bibendum egestas iaculis massa nisl malesuada. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Maximus eget fermentum odio phasellus non purus est. Ante condimentum neque at luctus nibh finibus facilisis. Euismod quam justo lectus commodo augue arcu dignissim. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Cubilia curae hac habitasse platea dictumst lorem ipsum.",
	},
];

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
							<AccordionContent className='text-[20px]'>
								{pol.description}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	);
};

export default Policies;
