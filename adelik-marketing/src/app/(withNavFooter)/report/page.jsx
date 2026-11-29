import Container from "@/components/ui/Container";

// components/HealthcareOverview.js
export default function Report() {
  return (
    <div className=" min-h-screen">
      <Container>
        <div className="  mt-10">
          {/* Header */}
          <header className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Adelik Healthcare Ltd
            </h1>
            <p className="text-gray-600 mt-2">
              Unit 16, Liss Business Centre, Station Road, Liss, GU33 7AW •
              07794 598019
            </p>
            <p className="mt-1">
              Provided and run by:{" "}
              <a
                href="#"
                className="text-indigo-600 hover:underline font-medium"
              >
                Adelik Healthcare Ltd
              </a>
            </p>
          </header>

          {/* Overview Section */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800">Overview</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p>
                  <span className="font-semibold">Latest inspection:</span> 20
                  July 2022
                </p>
                <p>
                  <span className="font-semibold">Report published:</span> 18
                  August 2022
                </p>
                <p>
                  <span className="font-semibold">Latest review:</span> 6 July
                  2023
                </p>
              </div>
              <div>
                <ul>
                  {[
                    "Safe",
                    "Effective",
                    "Caring",
                    "Responsive",
                    "Well-led",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex justify-between items-center border-b py-2"
                    >
                      <span>{item}</span>
                      <span className="text-green-600 font-medium">Good</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <a href="#" className="block mt-4 text-indigo-600 hover:underline">
              Download full inspection report
            </a>
          </section>

          {/* Specialisms / Who Runs This */}
          <section className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Specialisms */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Specialisms / services
                </h3>
                <ul className="mt-2 text-gray-600 space-y-2">
                  {[
                    "Personal care",
                    "Caring for adults over 65 yrs",
                    "Caring for adults under 65 yrs",
                    "Dementia",
                  ].map((item) => (
                    <li key={item} className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Who Runs This Service */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Who runs this service
                </h3>
                <ul className="mt-2 text-gray-600 space-y-2">
                  <li>
                    <span className="font-medium text-gray-800">
                      Adelik Healthcare Ltd
                    </span>{" "}
                    is run by Adelik Healthcare Ltd
                  </li>
                  <li>Ms Sherita Sheila Ncube (Registered Manager)</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
