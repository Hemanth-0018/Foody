import ContactUs from "../ContactUs"
import { render,screen } from "@testing-library/react";
import '@testing-library/jest-dom';

//describe is used for avoid the conflict or grouping the test of each component to avoid the mess or confusion
describe("It Used for testing Contact us page",()=>{
    //we can test or it for testing a component in react 
    it("Should load the contact us component",()=>{
        render(<ContactUs/>);
        const heading=screen.getByRole("heading");
        //Assertion
        expect(heading).toBeInTheDocument();
    })
    it("Should load the all input boxes in contact us component",()=>{
        render(<ContactUs/>);
        const input=screen.getAllByRole('textbox');
        //Assertion
        expect(input.length).toBe(2);
    })
    it("Should load the label name of the input",()=>{
        render(<ContactUs/>);
        const label=screen.getByPlaceholderText('name');
        //assertion
        expect(label).toBeInTheDocument();
    })
    it("Should load the button in contact us component",()=>{
        render(<ContactUs/>)
        const btn=screen.getByRole("button");
        expect(btn).toBeInTheDocument();
    })
    it("Should check whether submit text is present in buuton",()=>{
        render(<ContactUs/>)
        const Submit=screen.getByText("Submit");
        expect(Submit).toBeInTheDocument();
    })
})
