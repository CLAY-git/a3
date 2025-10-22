config.eventcfg = {
    dataImportParam: function (srcNodeId) {
        var options = {
            whereSql: ' 1=1',
            whereValue: '',
            whereType: ''
        };
        var pform = JxUtil.getParentForm(this.grid);
        if (srcNodeId == 'v_house_use_store') {
            var fyj_house_id = pform.get('fyj_product_move__fyj_out_house_id');
            options = {
                whereSql: "v_house_use_store.fyj_house_id = ? and v_house_use_store.fyj_is_plan = '0'",
                whereValue: fyj_house_id,
                whereType: 'string',
            };
        }

        return options;
    },
    clearAllSn: function () {
        var grid = this.grid;
        var auditing = window.auditing;
        if (auditing == '1' || auditing == '3') {
            JxHint.alert(jx.project.tip24); //单据已提交，不能删除
            return false;
        }
        var r = confirm(jx.project.tip26) //此动作将会清除所有数据，确认继续吗？
            if (r == true) {
                var src_id = window.src_id;
                var params = 'funid=fyj_order_sn_other_out&pagetype=editgrid&eventcode=clearAllSn&fyj_det_id=' + src_id;
                var endcall = function (data) {
                    grid.getStore().reload();
                };
                //发送请求
                Request.postRequest(params, endcall);
            }
    },
    //查看条码
    show_code: function () {
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var src_id = records[0].get("fyj_product_move_det__fyj_det_id");
        var product_id = records[0].get('fyj_product_move_det__fyj_product_id');
        var location_id = records[0].get('fyj_product_move_det__fyj_out_location_id');
        var batch_code = records[0].get('fyj_product_move_det__fyj_batch_code');
        var fyj_use_sn = records[0].get('fyj_product_move_det__fyj_use_sn');

        if (fyj_use_sn != '1') {
            JxHint.alert(jx.project.tip20); //此货品没有开启序列号管理，无序列号可查看
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var auditing = pform.get('fyj_product_move__fyj_auditing');
        var move_id = pform.get('fyj_product_move__fyj_move_id');
        var house_id = pform.get('fyj_product_move__fyj_out_house_id');
        window.main_id = move_id;
        window.auditing = auditing;
        window.src_id = src_id;
        window.product_id = product_id;
        window.location_id = location_id;
        window.house_id = house_id;
        window.batch_code = batch_code;
        window.grid = self.grid;
        window.fun_id = "fyj_product_move_det";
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
        var define = Jxstar.findNode('fyj_order_sn_product_move');
        Jxstar.showData({
            filename: define.gridpage, //define.layout
            title: define.nodetitle,
            pagetype: 'editgrid',
            nodedefine: define,
            callback: hdcall
        });
    },
    getBatchLocation: function () {
        var self = this;
        var grid = self.grid;
        var store = grid.getStore();
        var mrow = store.getModifiedRecords();
        if (mrow.length > 0) {
            //记录已被修改，是否需要先保存？
            if (confirm(jx.event.saveyes)) {
                this.editSave();
                return false;
            } else {
                store.rejectChanges();
            }
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_house_id = pform.get('fyj_product_move__fyj_out_house_id');
        var fkey_id = grid.fkValue;
        var fkey_name = grid.fkName.split("__")[1];
        var arr = grid.pkName.split("__");
        var key_name = arr[1];
        var table_name = arr[0];
        var params = "funid=app_ws&eventcode=orderupbatch&fyj_house_id=" + fyj_house_id + "&table_name=" + table_name + "&fkey_name=" + fkey_name + "&fkey_id=" + fkey_id + "&key_name=" + key_name;
        var hdcall = function () {
            store.reload();
        }
        Request.postRequest(params, hdcall);
    },
    startSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_move_det&key_name=fyj_det_id&location_name=fyj_out_location_id&control_type=1';
        for (var i = 0; i < records.length; i++) {
            params += '&keyIds=' + records[i].get('fyj_product_move_det__fyj_det_id');
        }
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_move_det&key_name=fyj_det_id&location_name=fyj_out_location_id&control_type=2';
        for (var i = 0; i < records.length; i++) {
            params += '&keyIds=' + records[i].get('fyj_product_move_det__fyj_det_id');
        }
        Request.postRequest(params, null);
    }
};

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    var form = JxUtil.getParentForm(grid);
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_product_move_det__fyj_move_num'||e.field == 'fyj_product_move_det__fyj_price'|| e.field == 'fyj_product_move_det__fyj_product_code' || e.field == 'fyj_product_move_det__fyj_product_name') {
            var fyj_move_num = e.record.get('fyj_product_move_det__fyj_move_num'); //调拨数量
			var fyj_price = e.record.get('fyj_product_move_det__fyj_price'); //单价
			if (!fyj_move_num || fyj_move_num.length <= 0||parseFloat(fyj_move_num) <= 0) {
				e.record.set('fyj_product_move_det__fyj_move_num', '0');
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_product_move_det__fyj_price', '0');
			}
        }
        if (e.field == 'fyj_product_move_det__fyj_product_date') {
            var fyj_shelf_life = e.record.get('fyj_product_move_det__fyj_shelf_life');
            var fyj_shelf_unit = e.record.get('fyj_product_move_det__fyj_shelf_unit');
            var fyj_product_date = e.record.get('fyj_product_move_det__fyj_product_date');
            var date = new Date(fyj_product_date.toDateString());
            var a = date.setDate(date.getDate());
            if (fyj_shelf_unit == '1') {
                var date_year = date.setFullYear(parseInt(date.getFullYear()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_year);
                e.record.set('fyj_product_move_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '2') {
                var date_month = date.setMonth((parseInt(date.getMonth()) + parseInt(fyj_shelf_life)));
                var date_new = new Date(date_month);
                e.record.set('fyj_product_move_det__fyj_invalid_date', date_new);
            }
            if (fyj_shelf_unit == '3') {
                var date_day = date.setDate(parseInt(date.getDate()) + parseInt(fyj_shelf_life));
                var date_new = new Date(date_day);
                e.record.set('fyj_product_move_det__fyj_invalid_date', date_new);
            }
        }
        if (e.field == 'fyj_product_move_det__fyj_batch_code') {
            var fyj_batch_code = e.record.get('fyj_product_move_det__fyj_batch_code');
            var fyj_product_id = e.record.get('fyj_product_move_det__fyj_product_id');
            if (fyj_product_id == null || fyj_product_id.length <= 0) {
                e.record.set('fyj_product_move_det__fyj_batch_code', '');
                JxHint.alert(jx.project.tip18); //请选择货品
                return false;
            } else {
                var params = "funid=app_ws&eventcode=getBatchInfo&product_id=" + fyj_product_id + "&batch_code=" + fyj_batch_code;
                var hdcall = function (data) {
                    if (data.is_exist == '1') {
                        e.record.set('fyj_product_move_det__fyj_product_date', data.fyj_product_date);
                        e.record.set('fyj_product_move_det__fyj_invalid_date', data.fyj_invalid_date);
                        e.record.set('fyj_product_move_det__fyj_batch_select', '1');
                    } else {
                        e.record.set('fyj_product_move_det__fyj_batch_select', '0');
                    }
                }
                Request.postRequest(params, hdcall);
            }
        }
    });
    grid.on('beforeedit', function (e) {
        //JxHint.alert("入库数量填写有误");
        var fyj_use_batch = e.record.get('fyj_product_move_det__fyj_use_batch');
        var fyj_use_shelf = e.record.get('fyj_product_move_det__fyj_use_shelf');
        var is_order_imp = e.record.get('fyj_product_move_det__is_order_imp');
        if (e.field == 'fyj_product_move_det__fyj_batch_code') {
            if (fyj_use_batch == '0') {
                return false;
            }
        }
        if (e.field == 'fyj_product_move_det__fyj_product_code') {
            if (is_order_imp == '0') {
                return false;
            }
        }
        if (e.field == 'fyj_product_move_det__fyj_shelf_life') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_product_move_det__fyj_shelf_unit') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_product_move_det__fyj_product_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }

        if (e.field == 'fyj_product_move_det__fyj_invalid_date') {
            if (fyj_use_shelf == '0') {
                return false;
            }
        }
    });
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

        var afScan = function () {
            mainForm = JxUtil.getParentForm(node.page);
            keyid = node.page.fkValue;
            var auditing = mainForm.get('fyj_product_move__fyj_auditing');
            if (auditing == '1' || auditing == '3') {
                alert(jx.project.tip21); //单据已提交，不能执行
                return;
            }
            var params = 'funid=fyj_product_move_det&eventcode=pcScan&pagetype=editgrid&barcode=' + code + '&keyid=' + keyid;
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
    tbar.initialConfig.name = 'jxstar22232_tool';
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
