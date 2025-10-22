config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_product_id = pform.get('fyj_product_bom__fyj_product_id');
        options= {
            whereSql: 'fyj_base_product_cfg.fyj_product_id <> ?',
            whereValue: fyj_product_id,
            whereType: 'string',
        };
        return options;
    }
}﻿