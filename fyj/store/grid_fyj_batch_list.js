Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'批号', width:143, sortable:true}, field:{name:'fyj_batch_list__fyj_batch_code',type:'string'}},
	{col:{header:'货品编码', width:135, sortable:true}, field:{name:'fyj_batch_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:169, sortable:true}, field:{name:'fyj_batch_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:163, sortable:true}, field:{name:'fyj_batch_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_batch_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:60, sortable:true}, field:{name:'fyj_batch_list__fyj_unit',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_batch_list__fyj_num',type:'float'}},
	{col:{header:'标签编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_batch_list__fyj_lable_code',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_batch_list__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_batch_list__fyj_list_id',type:'string'}},
	{col:{header:'拣货占用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_batch_list__fyj_occupy_num',type:'float'}},
	{col:{header:'可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_batch_list__fyj_use_num',type:'float'}},
	{col:{header:'入库日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_batch_list__fyj_in_date',type:'date'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_batch_list__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_batch_list__fyj_invalid_date',type:'date'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_batch_list__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_batch_list__fyj_type_code',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_batch_list__fyj_type_id',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product_cfg__fyj_use_shelf',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_batch_list'
	};
	
	
	var storeNumrenderTask = function (val, metaData, record) {
    var fyj_batch_code = record.get('fyj_batch_list__fyj_batch_code');
    var fyj_product_id = record.get('fyj_batch_list__fyj_product_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showBatch( \'' + fyj_batch_code + '\',\'' + fyj_product_id + '\')">' + val + '</a>';
    return html;
};
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_batch_list__fyj_batch_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}

config.eventcfg = {
    //查看条码
    showwater: function () {
        var self = this;
        var records = self.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;

        var fyj_list_id = records[0].get('fyj_batch_list__fyj_list_id');
        if (fyj_list_id.length == 0) {
            JxHint.alert(jx.sp.store_house001); //没有选择库存记录！
            return;
        }

        //过滤条件
        var where_sql = 'fyj_batch_list_water.fyj_list_id=?';
        var where_type = 'string';
        var where_value = fyj_list_id;

        //加载数据
        var hdcall = function (grid) {
            //显示数据
            JxUtil.delay(500, function () {
                Jxstar.loadData(grid, {
                    where_sql: where_sql,
                    where_value: where_value,
                    where_type: where_type
                });
            });
        };

        //显示数据
        var define = Jxstar.findNode('fyj_batch_list_water');
        Jxstar.showData({
            filename: define.gridpage,
            title: define.nodetitle,
            width: 1280,
            height: 600,
            pagetype: 'grid',
            nodedefine: define,
            callback: hdcall
        });
    },
    updateProductDate: function () {
        var self = this;
        var records = self.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;

        var fyj_list_id = records[0].get('fyj_batch_list__fyj_list_id');
        if (fyj_list_id.length == 0) {
            JxHint.alert(jx.sp.store_house001); //没有选择库存记录！
            return;
        }
        var fyj_use_shelf = records[0].get('fyj_base_product_cfg__fyj_use_shelf');
        var fyj_product_date = records[0].get('fyj_batch_list__fyj_product_date');
        var fyj_invalid_date = records[0].get('fyj_batch_list__fyj_invalid_date');
        if (fyj_use_shelf != '1') {
            JxHint.alert(jx.project.tip193); //该货品未开启保质期管理，不能执行
            return;
        }
		this.createWindowLocat(fyj_list_id,fyj_product_date,fyj_invalid_date);
    },
    //创建下达任务对话框
    createWindowLocat: function (fyj_list_id, fyj_product_date, fyj_invalid_date) {
        var self = this;
        var dataForm = new Ext.form.FormPanel({
            id: 'node_doss_depar_form1',
            style: 'padding:5px;',
            border: false,
            frame: false,
            baseCls: 'x-plain',
            items: [{
                    anchor: '100%',
                    border: false,
                    layout: 'column',
                    autoHeight: true,
                    items: [{
                            border: false,
                            columnWidth: 1,
                            layout: 'form',
                            style: 'padding-left:10px;',
                            items: [{
                                    xtype: 'datefield',
                                    fieldLabel: '生产日期',
                                    name: 'fyj_batch_list__fyj_product_date',
									value:fyj_product_date,
                                    format: 'Y-m-d',
                                    anchor: '100%'
                                }, {
                                    xtype: 'datefield',
                                    fieldLabel: '失效日期',
                                    name: 'fyj_batch_list__fyj_invalid_date',
									value:fyj_invalid_date,
                                    format: 'Y-m-d',
                                    anchor: '100%'
                                }
                            ]
                        }
                    ]
                }
            ]
        });
        //添加缺省值
        var form = dataForm.getForm();
        var self = this;
        //创建对话框
        var win = new Ext.Window({
            title: '提示',
            layout: 'fit',
            width: 500,
            height: 320,
            resizable: false,
            modal: true,
            closeAction: 'close',
            items: [dataForm],

            buttons: [{
                    text: jx.base.ok, //'确定'
                    handler: function () {
                        //数据校验
                        if (!form.isValid()) {
                            JxHint.alert(jx.event.datavalid); //'请确保输入的数据正确完整！'
                            return;
                        }
                        self.exebaoLocat(fyj_list_id, form);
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
    },
	//确定后发送请求
    exebaoLocat: function (fyj_list_id, form) {
        //设置请求的参数
        var params = 'funid=fyj_batch_list&fyj_list_id=' + fyj_list_id;
        params += JxUtil.getFormValues(form, false);
        params += '&pagetype=grid&eventcode=updateProductDate';
        //alert(params)
        var self = this;
        var endcall = function (data) {
            //重新加载数据
            self.grid.getStore().reload();
        };
        //发送请求
        Request.postRequest(params, endcall);
    }
}
		
	return new Jxstar.GridNode(config);
}