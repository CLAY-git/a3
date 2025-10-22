config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    grid.on('beforeedit', function (e) {
        var fyj_process_type = e.record.get('fyj_process_route_det__fyj_process_type');
        if (e.field == 'fyj_process_route_det__fyj_is_wage' || e.field == 'fyj_process_route_det__fyj_wage_by' || e.field == 'fyj_process_route_det__fyj_wage_price' || e.field == 'fyj_process_route_det__fyj_bg_num') {
            if (fyj_process_type != '1') {
                return false;
            }
        }
        if (e.field == 'fyj_process_route_det__fyj_out_price' || e.field == 'fyj_process_route_det__fyj_supplier_name') {
            if (fyj_process_type != '2') {
                return false;
            }
        }
        var fyj_is_wage = e.record.get('fyj_process_route_det__fyj_is_wage');
        if (e.field == 'fyj_process_route_det__fyj_wage_by' || e.field == 'fyj_process_route_det__fyj_wage_price') {
            if (fyj_is_wage != '1') {
                return false;
            }
        }
        var fyj_is_quality = e.record.get('fyj_process_route_det__fyj_is_quality');
        if (e.field == 'fyj_process_route_det__fyj_quality_case') {
            if (fyj_is_quality != '1') {
                return false;
            }
        }
    });
    grid.on('afteredit', function (e) {
        var line_num = e.record.data.fyj_process_route_det__fyj_seq_no; //数量
        if (line_num == null || line_num == '' || line_num == 'undefined' || line_num.length == 0) {
            var records = grid.store.data.items;
            var max_index = 0;
            for (var i = 0; i < records.length; i++) {
                var tnum = records[i].data.fyj_process_route_det__fyj_seq_no;
                if (tnum > max_index) {
                    max_index = tnum;
                }
            }
            e.record.set("fyj_process_route_det__fyj_seq_no", max_index + 1);
        }
        if (e.field == 'fyj_process_route_det__fyj_is_wage') {
            var fyj_is_wage = e.record.get('fyj_process_route_det__fyj_is_wage');
            if (fyj_is_wage == '1') {
                var fyj_wage_by = e.record.get('fyj_process_route_det__fyj_wage_by');
                if (!fyj_wage_by || fyj_wage_by.length <= 0) {
                    e.record.set('fyj_process_route_det__fyj_wage_by', '1');
                }
            }
        }
    });

    event.on('beforecreate', function (event) {
        var page = event.grid;
        var record = page.getStore().getAt(0);
		var line_num = record.get('fyj_process_route_det__fyj_seq_no');
		if (line_num == null || line_num == '' || line_num == 'undefined' || line_num.length == 0) {
			var rs = grid.store.data.items;
			var max_index = 0;
			for (var i = 0; i < rs.length; i++) {
				var tnum = rs[i].data.fyj_process_route_det__fyj_seq_no;
				if (tnum > max_index) {
                    max_index = tnum;
                }
			}
			record.set("fyj_process_route_det__fyj_seq_no", max_index + 1);
		}
    });
};

config.eventcfg = {
    //复制新增资产
    Copy: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        this.createWindow();
    },
    exeCheck: function (form) {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        var fyj_det_id = records[0].get('fyj_process_route_det__fyj_det_id');
        var num = form.findField('fyj_process_route_det__copy_num').getValue();
        if (num < 1) {
            JxHint.alert("复制数不能小于1");
            return;
        }
        //设置请求的参数
        var params = 'funid=fyj_process_route_det&fyj_det_id=' + fyj_det_id + '&num=' + num + '&pagetype=grid&eventcode=Copy';
        var endcall = function (data) {
            //重新加载数据
            self.grid.getStore().reload();
        };
        //发送请求
        //alert(params);
        Request.postRequest(params, endcall);
    },
    createWindow: function () {
        var printForm = new Ext.form.FormPanel({
            id: 'node_asset_copy',
            style: 'padding:20px;',
            border: false,
            frame: false,
            layout: 'form',
            baseCls: 'x-plain',
            items: [{
                    xtype: 'numberfield',
                    decimalPrecision: 1,
                    fieldLabel: '复制记录数',
                    name: 'fyj_process_route_det__copy_num',
                    allowBlank: false,
                    labelStyle: 'color:#0077FF;',
                    labelSeparator: '*',
                    anchor: '80%',
                    maxLength: 22
                }

            ]
        });

        //添加缺省值
        var form = printForm.getForm();
        var self = this;
        //创建对话框
        var win = new Ext.Window({
            title: '复制记录数',
            layout: 'fit',
            width: 400,
            height: 180,
            resizable: true,
            modal: true,
            closeAction: 'close',
            items: [printForm],

            buttons: [{
                    text: jx.base.ok, //'确定'
                    handler: function () {
                        //数据校验
                        if (!form.isValid()) {
                            JxHint.alert(jx.event.datavalid); //'请确保输入的数据正确完整！'
                            return;
                        }
                        self.exeCheck(form);
                        self.grid.getStore().reload();
                        win.close();
                    }
                }, {
                    text: jx.base.cancel, //'取消'
                    handler: function () {
                        win.close();
                    }
                }
            ]
        });
        win.show();
    }
}
