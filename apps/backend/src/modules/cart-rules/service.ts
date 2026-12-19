import { MedusaService } from "@medusajs/framework/utils"
import { CartRule } from "./models"

class CartRulesModuleService extends MedusaService({ CartRule }) {}

export default CartRulesModuleService
