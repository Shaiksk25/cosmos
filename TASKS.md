# TASKS.md: our plan

## Handoff note

- Done: SPEC.md, Part 1, Part 2, Part 3, Part 4, Part 5, Part 6, Part 7
- Next: All parts done
- Known problem: none yet

## Parts

- [x] **Part 1: Main view with sample data.** The app opens in green, white, and dark colours and shows the sample hotels in Kochi, Bengaluru, Chennai, and Hyderabad with addresses, seating capacity, food items, halal availability, contact details, and status badges. Checks: none yet.
- [x] **Part 2: Nearby hotel finder.** Type a city or area such as Kochi and tap Find Nearby Halal Hotels. Matching nearby hotels appear first with distances. Checks: 1.
- [x] **Part 3: Halal certificate details.** Tap View Certificate on a hotel to see the uploaded certificate image and status (Verified, Pending, or Not available), with no fake Verified badges. Checks: 2.
- [x] **Part 4: Customer reviews and online ordering.** Submit a star rating, halal availability feedback, and comment, and keep it saved after reload (starting with zero reviews). Show Order on Swiggy and Order on Zomato buttons when links exist. Checks: 3.
- [x] **Part 5: Add hotel (owner listing).** Add a hotel name, address, seating capacity, food items, contact details, certificate photo, and Swiggy or Zomato links, saved on this phone. Checks: none yet.
- [x] **Part 6: Edge cases.** Empty location search shows all hotels without distance, missing Swiggy or Zomato links stay disabled, missing certificate photos show Not available, empty required boxes show an error, and `reset=1` in the address clears saved data. Checks: 4.
- [x] **Part 7: Phone GPS location.** Tap Use My Location to read phone GPS coordinates and sort listed hotels by distance in km, or show a clear message if GPS is blocked. Checks: 5.
