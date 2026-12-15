// type FieldProps = React.ComponentProps<typeof Input> & {
//     label: string;
//     name: string;
// };
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// function Field({ label, name, className, ...props }: FieldProps) {
//     return (
//         <div className={`flex flex-col gap-2 ${className ?? ""}`}>
//             <Label htmlFor={name}>{label}</Label>
//             <Input id={name} name={name} required {...props} />
//         </div>
//     );
// }

// export async function LeadForm() {

//     return (<form onSubmit={ } className="flex flex-col gap-6">
//         <fieldset
//             disabled={ }
//             className="flex flex-col gap-4"
//         >
//             <legend className="mb-1 text-sm font-medium">
//                 Property
//             </legend>

//             <Field
//                 label="Street address"
//                 name="property_street_address"
//                 autoComplete="street-address"
//                 placeholder="101 Katipunan Ave"
//             />

//             <div className="grid gap-4 sm:grid-cols-2">
//                 <Field
//                     label="City"
//                     name="property_city"
//                     autoComplete="address-level2"
//                     placeholder="Quezon City"
//                 />
//                 <Field
//                     label="State / Province"
//                     name="property_state"
//                     autoComplete="address-level1"
//                     placeholder="Metro Manila"
//                 />
//             </div>

//             <Field
//                 label="Postcode"
//                 name="property_postcode"
//                 autoComplete="postal-code"
//                 inputMode="numeric"
//                 placeholder="1108"
//                 className="sm:w-1/2"
//             />
//         </fieldset>

//         <fieldset
//             disabled={isPending}
//             className="flex flex-col gap-4"
//         >
//             <legend className="mb-1 text-sm font-medium">
//                 Primary contact
//             </legend>

//             <div className="grid gap-4 sm:grid-cols-2">
//                 <Field
//                     label="First name"
//                     name="first_name"
//                     autoComplete="given-name"
//                     placeholder="Camila"
//                 />
//                 <Field
//                     label="Last name"
//                     name="last_name"
//                     autoComplete="family-name"
//                     placeholder="Torres"
//                 />
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2">
//                 <Field
//                     label="Phone"
//                     name="phone"
//                     type="tel"
//                     autoComplete="tel"
//                     placeholder="0917-555-0108"
//                 />
//                 <Field
//                     label="Email"
//                     name="email"
//                     type="email"
//                     autoComplete="email"
//                     placeholder="camila@example.com"
//                 />
//             </div>
//         </fieldset>
//     </form>)
// }