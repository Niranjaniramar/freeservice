const foodServices =[
  {
    "id": 1,
    "name": "No Food Waste (NFW) – Kitchen Hub",
    "verification": "Verified",
    "address": "No Food Waste Kitchen Hub, Kodungaiyur Zone Operations, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Centralized kitchen; distribution across North Chennai including Kodungaiyur"
  },
  {
    "id": 2,
    "name": "Esijeni Charitable Trust",
    "verification": "Unverified",
    "address": "Esijeni Charitable Trust, Kodungaiyur Residential Area, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Food support linked with child welfare activities"
  },
  {
    "id": 3,
    "name": "Thayagam Old Age Home – Feeding Program",
    "verification": "Unverified",
    "address": "Thayagam Old Age Home, Kodungaiyur Locality, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Elder care facility with periodic feeding programs"
  },
  {
    "id": 4,
    "name": "Child Care Foundation – Nutrition Support",
    "verification": "Unverified",
    "address": "Child Care Foundation, Kodungaiyur Area Operations, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Child nutrition and welfare-focused food support"
  },
  {
    "id": 5,
    "name": "Jeevitham Trust – Community Feeding",
    "verification": "Unverified",
    "address": "Jeevitham Trust, Kodungaiyur Community Zone, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "General welfare trust with food distribution activities"
  },
  {
    "id": 6,
    "name": "Sivanandha Foundation – Food Bank Operations",
    "verification": "Unverified",
    "address": "Sivanandha Foundation, Kodungaiyur Sector, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Food bank–style storage and redistribution"
  },
  {
    "id": 7,
    "name": "Myrtle Social Welfare Network",
    "verification": "Unverified",
    "address": "Myrtle Social Welfare Network, Kodungaiyur Community Area, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Community kitchen–oriented food support"
  },
  {
    "id": 8,
    "name": "Jeeva Jyothi – Slum Outreach Feeding",
    "verification": "Unverified",
    "address": "Jeeva Jyothi Outreach, Slum Clusters of Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Mobile food distribution for slum communities"
  },
  {
    "id": 9,
    "name": "Parivaar Autism Charitable Trust – Food Support",
    "verification": "Unverified",
    "address": "Parivaar Autism Charitable Trust, Kodungaiyur Area, Chennai, Tamil Nadu – 600118",
    "notes": "Special needs support with food assistance"
  },
  {
    "id": 10,
    "name": "Hirwani's World Organization – Food Services",
    "verification": "Unverified",
    "address": "Hirwani's World Organization, Kodungaiyur Operations Zone, Chennai, Tamil Nadu – 600118",
    "notes": "Multi-service NGO including food distribution"
  },

  {
    "id": 11,
    "name": "Robin Hood Army – KKD Nagar Drives",
    "verification": "Unverified",
    "address": "Robin Hood Army Distribution Point, KKD Nagar, Kodungaiyur East, Chennai, Tamil Nadu – 600118",
    "notes": "Volunteer-based street feeding drives"
  },

  {
    "id": 12,
    "name": "Sri Bhavani Mess – Community Feeding",
    "verification": "Unverified",
    "address": "Sri Bhavani Mess, T.H. Road Vicinity, Kodungaiyur West, Chennai, Tamil Nadu – 600118",
    "notes": "Local mess supporting community feeding"
  },
  {
    "id": 13,
    "name": "Annapoorani Hotel & Catering – Annadanam",
    "verification": "Unverified",
    "address": "Annapoorani Hotel & Catering Services, Kodungaiyur West, Chennai, Tamil Nadu – 600118",
    "notes": "Occasional annadanam programs"
  },
  {
    "id": 14,
    "name": "Thiruvalluvar Nagar Tiffin Services",
    "verification": "Unverified",
    "address": "10/30A, Ground Floor, Ward 36, Thiruvalluvar Nagar, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Local tiffin service involved in low-cost food distribution"
  },
  {
    "id": 15,
    "name": "Selavayal Temple – Annadanam",
    "verification": "Unverified",
    "address": "Selavayal Temple Premises, Selavayal, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Temple-based free meal service"
  },
  {
    "id": 16,
    "name": "Ward 36 Community Kitchen",
    "verification": "Unverified",
    "address": "Ward 36 Municipal Community Kitchen, Selavayal Area, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Municipal emergency and crisis feeding"
  },

  {
    "id": 17,
    "name": "Brindavan Nagar Temple – Annadanam",
    "verification": "Verified",
    "address": "Brindavan Nagar Temple, Brindavan Nagar, Kodungaiyur, Chennai, Tamil Nadu – 600118",
    "notes": "Regular temple annadanam program"
  },
  {
    "id": 18,
    "name": "Sivanandha Foundation – Kitchen Unit",
    "verification": "Unverified",
    "address": "Sivanandha Foundation Kitchen Unit, Kodungaiyur Extended Area, Chennai, Tamil Nadu – 600118",
    "notes": "Extended community feeding operations"
  },
  {
    "id": 19,
    "name": "Jeeva Jyothi Outreach – Extended Area",
    "verification": "Unverified",
    "address": "Jeeva Jyothi Outreach Zones, Kodungaiyur Extended Area, Chennai, Tamil Nadu – 600118",
    "notes": "Food distribution for homeless and slum populations"
  },
  {
    "id": 20,
    "name": "Thayagam Feeding Program – Extended",
    "verification": "Unverified",
    "address": "Thayagam Feeding Program Locations, Kodungaiyur Extended Area, Chennai, Tamil Nadu – 600118",
    "notes": "Elder and homeless feeding program"
  },
  {
    "id": 21,
    "name": "Local Church Soup Kitchen",
    "verification": "Unverified",
    "address": "Church-Based Soup Kitchen, Kodungaiyur Extended Area, Chennai, Tamil Nadu – 600118",
    "notes": "Faith-based food service"
  },
  {
    "id": 22,
    "name": "Ward 37 Community Mess",
    "verification": "Unverified",
    "address": "Ward 37 Municipal Community Mess, Kodungaiyur Extended Area, Chennai, Tamil Nadu – 600118",
    "notes": "Municipal feeding during emergencies"
  }
]
module.exports = foodServices;