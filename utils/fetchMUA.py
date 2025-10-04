import requests
import json

# All US states + DC (HRSA likely only supports these codes)
state_codes = [
    "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
    "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
    "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
    "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
    "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"
]

all_data = []

for state in state_codes:
    url = f"https://data.hrsa.gov/Muafind/find?state={state}&counties=&id="
    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()
        data = response.json()

        for item in data:
            geoid = item.get("Component_GEOID")
            mua_score = item.get("MUA_SCORE")
            all_data.append({
                "State": state,
                "GeoID": geoid,
                "MUA_Score": mua_score
            })
        print(f"Fetched {len(data)} records for {state}")

    except Exception as e:
        print(f"Error fetching {state}: {e}")

# Save to JSON
with open("mua_data_all_states.json", "w") as f:
    json.dump(all_data, f, indent=2)

print(f"Total records collected: {len(all_data)}")