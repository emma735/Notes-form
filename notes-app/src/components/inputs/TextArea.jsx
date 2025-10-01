const TextAreaInput = ({label, name, value, onChange, required=false}) => {
    return ( 
          <div className="mb-4">
            <label htmlFor={name} className="block font-semibold">
              Description
            </label>
            <textarea
              name={name}
              id="description"
              className="w-full p-2 border rounded-lg"
              value={value}
              onChange={onChange}
            />
          </div>
     );
}
 
export default TextAreaInput;