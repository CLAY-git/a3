config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('beforeedit', function (e) {
        var fyj_use_batch = e.record.get('fyj_work_pick_back_det__fyj_use_batch');
        var fyj_use_shelf = e.record.get('fyj_work_pick_back_det__fyj_use_shelf');
        if (e.field == 'fyj_work_pick_back_det__fyj_batch_code') {
            if (fyj_use_batch == '0') {
                return false;
            }
        }
        if (e.field == 'fyj_work_pick_back_det__fyj_shelf_life') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }
        if (e.field == 'fyj_work_pick_back_det__fyj_shelf_unit') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }
        if (e.field == 'fyj_work_pick_back_det__fyj_product_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
            var fyj_batch_select = e.record.get('fyj_work_pick_back_det__fyj_batch_select');
            if (fyj_batch_select == '1') {
                return false;
            }
        }
        if (e.field == 'fyj_work_pick_back_det__fyj_invalid_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
            var fyj_batch_select = e.record.get('fyj_work_pick_back_det__fyj_batch_select');
            if (fyj_batch_select == '1') {
                return false;
            }
        }
    });

    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_work_pick_back_det__fyj_back_num'||e.field == 'fyj_work_pick_back_det__fyj_price' || e.field == 'fyj_work_pick_back_det__fyj_product_code' || e.field == 'fyj_work_pick_back_det__fyj_product_name') {
            var fyj_back_num = e.record.get('fyj_work_pick_back_det__fyj_back_num'); //退还数量
			var fyj_price = e.record.get('fyj_work_pick_back_det__fyj_price'); //单价
			if (!fyj_back_num || fyj_back_num.length <= 0||parseFloat(fyj_back_num) <= 0) {
				e.record.set('fyj_work_pick_back_det__fyj_back_num', '0');
				fyj_back_num = e.record.get('fyj_work_pick_back_det__fyj_back_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_work_pick_back_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_work_pick_back_det__fyj_price'); //采购数量
			}  
			e.record.set('fyj_work_pick_back_det__fyj_money', parseFloat(fyj_back_num) * parseFloat(fyj_price));
        }
        if (e.field == 'fyj_work_pick_back_det__fyj_product_date') {
            var fyj_shelf_life = e.record.get('fyj_work_pick_back_det__fyj_shelf_life');
            var fyj_shelf_unit = e.record.get('fyj_work_pick_back_det__fyj_shelf_unit');
            var fyj_product_date = e.record.get('fyj_work_pick_back_det__fyj_product_date');
            var date = new Date(fyj_product_date.toDateString());
            var a = date.setDate(date.getDate());
            if (fyj_shelf_unit == '1') {
                var date_year = date.setFullYear(parseInt(date.getFullYear()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_year);
                e.record.set('fyj_work_pick_back_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '2') {
                var date_month = date.setMonth((parseInt(date.getMonth()) + parseInt(fyj_shelf_life)));
                var date_new = new Date(date_month);
                e.record.set('fyj_work_pick_back_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '3') {
                var date_day = date.setDate(parseInt(date.getDate()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_day);
                e.record.set('fyj_work_pick_back_det__fyj_invalid_date', date_new);
            }
        }
        if (e.field == 'fyj_work_pick_back_det__fyj_batch_code') {
            var fyj_batch_code = e.record.get('fyj_work_pick_back_det__fyj_batch_code');
            var fyj_product_id = e.record.get('fyj_work_pick_back_det__fyj_product_id');
            if (fyj_product_id == null || fyj_product_id.length <= 0) {
                e.record.set('fyj_work_pick_back_det__fyj_batch_code', '');
                JxHint.alert(jx.project.tip18); //请选择货品
                return false;
            } else {
                var params = "funid=app_ws&eventcode=getBatchInfo&product_id=" + fyj_product_id + "&batch_code=" + fyj_batch_code;
                var hdcall = function (data) {
                    if (data.is_exist == '1') {
                        e.record.set('fyj_work_pick_back_det__fyj_product_date', data.fyj_product_date);
                        e.record.set('fyj_work_pick_back_det__fyj_invalid_date', data.fyj_invalid_date);
                        e.record.set('fyj_work_pick_back_det__fyj_batch_select', '1');
                    } else {
                        e.record.set('fyj_work_pick_back_det__fyj_batch_select', '0');
                    }
                }
                Request.postRequest(params, hdcall);
            }
        }
    });
};
config.eventcfg = {
    dataImportParam: function (srcNodeId) {
        var options = {
            whereSql: ' 1=1',
            whereValue: '',
            whereType: ''
        };
        if (srcNodeId == 'fyj_sel_work_pick_back') {
            var pform = JxUtil.getParentForm(this.grid);
            var fyj_work_id = pform.get('fyj_work_pick_back__fyj_work_id');
            options = {
                whereSql: 'fyj_work_order_pick.fyj_work_id = ?',
                whereValue: fyj_work_id,
                whereType: 'string',
            };
        }

        return options;
    },
    //查看序列号
    showCode: function () {
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var record = records[0];
        var src_id = record.get('fyj_work_pick_back_det__fyj_det_id');
        var fyj_det_id = record.get('fyj_work_pick_back_det__fyj_det_id');
        var fyj_use_sn = record.get('fyj_work_pick_back_det__fyj_use_sn');
        var batch_code = records[0].get('fyj_work_pick_back_det__fyj_batch_code');
        var product_id = records[0].get('fyj_work_pick_back_det__fyj_product_id');
        if (fyj_use_sn == '0') {
            JxHint.alert(jx.project.tip20); //此货品没有开启序列号管理，无序列号查看
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_auditing = pform.get('fyj_work_pick_back__fyj_auditing');
        var fyj_back_id = pform.get('fyj_work_pick_back__fyj_back_id');
        window.main_id = fyj_back_id;
        window.auditing = fyj_auditing;
        window.product_id = product_id;
        window.batch_code = batch_code;
        window.grid = self.grid;
        window.src_id = fyj_det_id;
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
        var where_type = 'string';
        var where_value = src_id;
        //加载数据
        var hdcall = function (grid) {
            //设置外键值与目标功能ID
            grid.destGrid = self.grid;
            //删除GRID的自定义参数
            grid.on('beforedestroy', function (gp) {
                gp.destSrcdetId = null;
                delete gp.destSrcdetId;
                gp.destSrcId = null;
                delete gp.destSrcId;
                gp.destGrid = null;
                delete gp.destGrid;
                gp = null;
                return true;
            });
            //显示数据
            JxUtil.delay(500, function () {
                grid.fkValue = src_id;
                Jxstar.loadData(grid, {
                    where_sql: where_sql,
                    where_value: where_value,
                    where_type: where_type
                });
            });
        };

        //打开&显示序列号
        var define = Jxstar.findNode('fyj_order_sn_pick_back');
        Jxstar.showData({
            filename: define.gridpage, //define.layout
            title: define.nodetitle,
            pagetype: 'editgrid',
            nodedefine: define,
            callback: hdcall
        });
    }
}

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

        var afScan = function () {
            mainForm = JxUtil.getParentForm(node.page);
            keyid = node.page.fkValue;
            var auditing = mainForm.get('fyj_work_pick__fyj_auditing');
            if (auditing == '1' || auditing == '3') {
                alert(jx.project.tip21); //单据已提交，不能执行
                return;
            }
            var params = 'funid=fyj_work_pick_back_det&eventcode=pcScan&pagetype=editgrid&barcode=' + code + '&keyid=' + keyid;
            //alert(params);
            var endcall = function (data) {
                node.page.getStore().reload();
                code.focus();
            };
            //发送请求
            Request.postRequest(params, endcall);
        }
        var in_id = node.page.fkValue;
        if (!in_id || in_id.length <= 0 || in_id == '-nodata-') {
            mainForm.formNode.event.save(afScan);
        } else {
            afScan()
        }
    };
    tbar.initialConfig.name = 'jxstar22228_tool';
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
