class TreatmentEngine:
    TREATMENT_MATRIX = {
        "coffee": {"treatment": "Aqueous Enzymatic Cleanser", "base_duration": 1.5},
        "oil": {"treatment": "Surfactant Degreasing Agent", "base_duration": 2.5},
        "mud": {"treatment": "High-Pressure Water Jet", "base_duration": 1.0},
        "sauce": {"treatment": "Enzyme Detergent Formula", "base_duration": 2.0},
        "ink": {"treatment": "Solvent Extraction Solution", "base_duration": 3.0},
        "turmeric": {"treatment": "Alkaline Oxidation Agent", "base_duration": 2.5},
        "paint": {"treatment": "Targeted Organic Solvent", "base_duration": 3.5},
    }

    @classmethod
    def get_recommendation(cls, stain_type: str, size_category: str) -> dict:
        stain_key = stain_type.lower()
        rule = cls.TREATMENT_MATRIX.get(
            stain_key,
            {"treatment": "Standard Detergent Wash", "base_duration": 1.5},
        )

        multiplier = 1.0
        if size_category == "Medium":
            multiplier = 1.5
        elif size_category == "Large":
            multiplier = 2.0

        duration = round(rule["base_duration"] * multiplier, 1)

        return {
            "treatment": rule["treatment"],
            "spray_duration": duration,
        }
