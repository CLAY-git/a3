config.eventcfg = {
    clearAllSn: function () {
		var self = this;
		var pform = JxUtil.getParentForm(self.grid);
		var fyj_enter_id = pform.get('fyj_product_sn_enter__fyj_enter_id');

        var r = confirm(jx.project.tip26); //此动作将会清除所有数据，确认继续吗？
        if (r == true) {
            var params = 'funid=fyj_order_sn_enter&pagetype=editgrid&eventcode=clearAllSn&fyj_det_id=' + fyj_enter_id;
            var endcall = function (data) {
                self.grid.getStore().reload();
            };
            //发送请求
            Request.postRequest(params, endcall);
        }
    }
};
config.toolext = function (node, tbar, extItems) {

    //查询数据
    var query = function (tbar, tnode) {

        var getValue = function (name) {
            var obj = tbar.find('name', name)[0];
            if (Ext.isEmpty(obj))
                return '';
            return obj.getValue();
        };

        var code = getValue('code');
        // 请求前清空
        tbar.find('name', 'code')[0].setValue('');
        if (!code || code.length <= 0) {
            return;
        }
        var mainForm = JxUtil.getParentForm(node.page, true);
		var fyj_enter_id = node.page.fkValue;
        var afScan = function () {
            mainForm = JxUtil.getParentForm(node.page);
            keyid = node.page.fkValue;
            var auditing = mainForm.get('fyj_product_sn_enter__fyj_auditing');
            if (auditing == '1' || auditing == '3') {
                alert(jx.project.tip21); //单据已提交，不能执行
                return;
            }
            var params = "funid=fyj_order_sn_enter&eventcode=createBarcode&fun_id=fyj_product_sn_enter&barcode=" + code + "&src_id=" + fyj_enter_id;
            //alert(params);
            var endcall = function (data) {
                node.page.getStore().reload();
                code.focus();
            };
            //发送请求
            Request.postRequest(params, endcall);
        }
        
        if (!fyj_enter_id || fyj_enter_id.length <= 0 || fyj_enter_id == '-nodata-') {
            mainForm.formNode.event.save(afScan);
        } else {
            afScan()
        }

    };
    tbar.initialConfig.name = 'jxstar2131_tool';
    var items = [{
            xtype: 'tbtext',
            text: jx.project.tip23
        }, {
            xtype: 'textfield',
            fieldLabel: jx.project.tip22,
            id: 'code',
            name: 'code',
            anchor: '94.5%',
            triggerClass: 'x-form-search-trigger',
            width: 180,
            maxLength: 5000,
            allowBlank: true,
            labelStyle: 'color:#0077FF;',
            editable: false,
            listeners: {
                specialkey: function (f, e) {
                    if (e.getKey() == e.ENTER) {
                        query(tbar, node);
                    }

                }
            }
        }
    ];

    for (var i = 0; i < items.length; i++) {
        tbar.insert(i, items[i]);
    }

};