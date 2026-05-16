import { useForm } from 'react-hook-form';

export default function LeadForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      // Temporary log until our backend API is ready
      console.log("Lead data captured:", data);
      
      alert("Form submitted! Check your browser console to see the captured object.");
      reset();
    } catch (error) {
      console.error("Error submitting form", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-md my-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Request an Inspection
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            {...register("name", { required: "Name is required" })}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="John Doe"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        {/* Contact */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Phone / WhatsApp Number</label>
          <input
            type="tel"
            {...register("phone", { required: "Phone number is required" })}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="+92 300 1234567"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        {/* Pest Type Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Pest Type</label>
          <select
            {...register("pestType", { required: "Please select a pest type" })}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a problem...</option>
            <option value="termites">Termites</option>
            <option value="rodents">Rodents (Mice/Rats)</option>
            <option value="bedbugs">Bed Bugs</option>
            <option value="cockroaches">Cockroaches</option>
          </select>
          {errors.pestType && <p className="text-red-500 text-xs mt-1">{errors.pestType.message}</p>}
        </div>

        {/* Urgency Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Urgency Level</label>
          <div className="mt-2 space-x-4">
            <label className="inline-flex items-center">
              <input type="radio" value="low" {...register("urgency")} defaultChecked className="text-blue-600" />
              <span className="ml-2 text-sm text-gray-700">Standard</span>
            </label>
            <label className="inline-flex items-center">
              <input type="radio" value="high" {...register("urgency")} className="text-red-600" />
              <span className="ml-2 text-sm text-gray-700 text-red-600 font-semibold">Emergency</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
        >
          Get Free Estimate
        </button>
      </form>
    </div>
  );
}