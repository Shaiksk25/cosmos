# COSMOS - Halal Food Finder

**One-line pitch:** Helps Dhanish find nearby hotels serving halal food with certificate status, customer reviews, and Swiggy or Zomato links.

## 1. The person and the problem

**Person:** Dhanish, a diner in Kochi who wants trustworthy halal meals.

**Pain:** Hotels sometimes claim their food is halal without showing reliable proof. Finding trustworthy halal hotels nearby is hard before visiting or ordering.

## 2. When and where they use it

On his phone, before visiting a hotel or ordering food online, to check nearby halal hotels and their certificate details in one place.

## 3. Features (most important first)

1. Nearby Hotel Finder: Enter a location (such as Kochi) or tap "Use My Location" to use phone GPS and see nearby halal hotels with full addresses and distances.
2. Halal Certificate Details: Show owner-uploaded certificate images and clear status labels (Verified, Pending, or Not available).
3. Customer Reviews and Online Ordering: Let users submit ratings and halal availability feedback, and open Swiggy or Zomato links when provided.
4. Add Hotel (Owner Listing): Let a hotel owner add hotel details, seating capacity, menu items, contact info, a certificate image, and Swiggy or Zomato links on this phone.

## 4. The story of use

1. Dhanish opens Cosmos on his phone before lunch.
2. He types "Kochi" in the location box and taps "Find Nearby Halal Hotels".
3. He sees nearby Kochi hotels sorted by distance, with certificate status badges (Pending or Not available).
4. He opens a hotel's certificate details to check the uploaded image and note.
5. He reads customer reviews or submits his own rating, and taps Swiggy or Zomato if a link is available.

## 5. What the app remembers

- Sample hotels in Kochi, Bengaluru, Chennai, and Hyderabad (name, address, city, coordinates, seating capacity, food items, halal availability, contact details, certificate image, certificate status, and Swiggy/Zomato links).
- Any new hotels added through the Add Hotel form.
- Customer reviews submitted by the user (hotel, reviewer name, star rating, halal availability feedback, and comment), starting with zero reviews.
- All user-added data is saved in the browser under one key (`cosmos`).

## 6. Checks

**Check 1: Find nearby hotels in Kochi**
- Start: Open an empty app (`?reset=1`).
- Do: Type `Kochi` in the location box and tap `Find Nearby Halal Hotels`.
- See: Kochi sample hotels (`Malabar Crescent Dine`, `Al-Reem Arabian Mandi`, `Fort Spice Heritage Hotel`, `Kakkanad Zaika Kitchen`) appear at the top with distances in km.

**Check 2: Certificate status honesty and preview**
- Start: Open an empty app (`?reset=1`).
- Do: Tap `View Certificate` on `Malabar Crescent Dine`.
- See: A certificate preview opens with status `Pending` and a note that no hotel is marked `Verified` without an official source check.

**Check 3: Submit a customer review and keep it after reload**
- Start: Open an empty app (`?reset=1`).
- Do: Go to `Reviews`, choose `Malabar Crescent Dine`, enter name `Dhanish`, pick `5` stars, write `Clean place and clear certificate`, and tap `Submit Review`. Reload the page.
- See: The review stays visible under `Reviews` (`1` review) along with the notice that customer reviews are not official halal certification.

**Check 4: Empty hotel form edge case**
- Start: Open an empty app (`?reset=1`).
- Do: Go to `Add Hotel` and tap `Submit Hotel Listing` without typing a hotel name or address.
- See: The app does not add an empty hotel and shows a clear message asking for the required fields.

**Check 5: Use phone GPS location**
- Start: Open an empty app (`?reset=1`).
- Do: Tap `Use My Location`.
- See: If location access is allowed, listed hotels sort by distance from your phone GPS with distances in km; if location access is blocked or unavailable, a clear error message appears and all listed hotels stay visible.

## 7. Edge cases

- If the location box is empty and the user taps `Find Nearby Halal Hotels`, show all listed hotels without distances.
- If a hotel has no Swiggy or Zomato link, disable that button and show that no link was added.
- If a hotel owner submits a hotel without uploading a certificate image, set status to `Not available` (never `Verified`).
- If a required box in `Add Hotel` or `Reviews` is empty, show an error message and do not save.
- If `?reset=1` is in the web address, clear saved `cosmos` browser data and restore the clean sample state.
- If the user denies phone GPS access or GPS is unavailable, show a clear error message and keep all listed hotels visible.

## 8. Look and feel

green, white, dark

## 9. Not doing

- No login, user accounts, or online database sharing data between phones.
- No fake government verification (never mark a certificate `Verified` without an official certifying source).
- No fake pre-written customer reviews.
- No code loaded from outside websites.

## 10. Later

- Official halal certification authority verification lookup.
- Live Swiggy and Zomato API ordering integration.
- Shared community reviews across different phones.
