Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_product_bom__fyj_auditing',type:'string'}},
	{col:{header:'父件货品编码', width:118, sortable:true}, field:{name:'fyj_product_bom__fyj_product_code',type:'string'}},
	{col:{header:'父件货品名称', width:172, sortable:true}, field:{name:'fyj_product_bom__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_product_bom__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_bom__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:52, sortable:true}, field:{name:'fyj_product_bom__fyj_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_product_bom__fyj_type_name',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_bom__fyj_type_code',type:'string'}},
	{col:{header:'版本号', width:100, sortable:true}, field:{name:'fyj_product_bom__fyj_version_no',type:'string'}},
	{col:{header:'默认BOM', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_product_bom__fyj_is_default',type:'string'}},
	{col:{header:'单号', width:155, sortable:true}, field:{name:'fyj_product_bom__fyj_bom_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_bom__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:135, sortable:true}, field:{name:'fyj_product_bom__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_bom__fyj_edit_date',type:'date'}},
	{col:{header:'备注', width:217, sortable:true}, field:{name:'fyj_product_bom__fyj_memo',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom__fyj_bom_id',type:'string'}},
	{col:{header:'已停用', width:100, sortable:true, colindex:10000, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_product_bom__is_invalid',type:'string'}},
	{col:{header:'父级货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom__fyj_product_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom__fyj_type_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom__fyj_edit_deptid',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_bom__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_bom__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_bom'
	};
	
	
	config.eventcfg = {
    //复制新增
    copyCreate: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        this.createWindow();
    },
    exeCheck: function (form) {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        var keyid = records[0].get('fyj_product_bom__fyj_bom_id');
        var copy_num = form.findField('copy_num').getValue();
        if (copy_num < 1) {
            JxHint.alert(jx.project.tip183); //复制数量必须大于0
            return;
        }
        //设置请求的参数
        var params = 'funid=fyj_product_bom&keyid=' + keyid + '&copy_num=' + copy_num + '&pagetype=grid&eventcode=copyCreate';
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
                    fieldLabel: jx.project.tip184, //复制数量
                    name: 'copy_num',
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
            title: jx.project.tip185, //复制新增产品BOM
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
    },
    //生成采购订单
    createPurOrder: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        this.createWindow1();
    },
    exeCheck1: function (form) {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        var keyid = records[0].get('fyj_product_bom__fyj_bom_id');
        var product_num = form.findField('product_num').getValue();
        if (product_num < 1) {
            JxHint.alert(jx.project.tip186); //project.tip186
            return;
        }
        //设置请求的参数
        var params = 'funid=fyj_product_bom&keyid=' + keyid + '&product_num=' + product_num + '&pagetype=grid&eventcode=createPurOrder';
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成采购单,打开采购单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_pur_order';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            //重新加载数据
            self.grid.getStore().reload();
        };
        //发送请求
        //alert(params);
        Request.postRequest(params, endcall);
    },
    createWindow1: function () {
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
                    fieldLabel: jx.project.tip187, //产品数量
                    name: 'product_num',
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
            title: jx.project.tip188, //生成采购订单的产品数量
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
                        self.exeCheck1(form);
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
    },
	createWorkPick: function () {
		var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
		var records = this.grid.getSelectionModel().getSelections();
        var keyid = records[0].get('fyj_product_bom__fyj_bom_id');
        var queryForm = new Ext.form.FormPanel({
            layout: 'form',
            labelAlign: 'right',
            labelWidth: 80,
            border: false,
            baseCls: 'x-plain',
            autoHeight: true,
            bodyStyle: 'padding: 20px 10px 0 10px;',
            items: [{
                    xtype: 'numberfield',
                    decimalPrecision: 1,
                    fieldLabel: jx.project.tip187, //产品数量
                    name: 'fyj_product_num',
                    allowBlank: false,
                    labelStyle: 'color:#0077FF;',
                    labelSeparator: '*',
                    anchor: '80%',
                    maxLength: 22
                }
            ]
        });

        //创建对话框
        var self = this;
        var win = new Ext.Window({
            title: jx.project.tip189, //设置产品数量
            layout: 'fit',
            width: 400,
            height: 170,
            resizable: false,
            modal: true,
            closeAction: 'close',
            items: [queryForm],

            buttons: [{
                    text: jx.base.ok, //确定
                    handler: function () {
                        var form = queryForm.getForm();
                        if (!form.isValid())
                            return;
						var fyj_product_num = form.get('fyj_product_num');
                        var param = 'funid=fyj_product_bom&eventcode=createWorkPick&fyj_product_num='+fyj_product_num+"&keyid="+keyid;
                        var hc = function (data) {
							var in_where_sql = data.in_where_sql;
							//有生成采购单,打开采购单页面
							if (in_where_sql && in_where_sql != '') {
								var nodeId = 'fyj_work_pick';
								var pageParam = {
									whereSql: in_where_sql,
									whereValue: '',
									whereType: ''
								};
								Jxstar.createNode(nodeId, pageParam);
							}
                            win.close();
                        };
                        //上传附件
                        Request.postRequest(param, hc);
                    }
                }, {
                    text: jx.base.cancel, //取消
                    handler: function () {
                        win.close();
                    }
                }
            ]
        });
        win.show();
    },
	createPurIn: function () {
		var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
		var records = this.grid.getSelectionModel().getSelections();
        var keyid = records[0].get('fyj_product_bom__fyj_bom_id');
        var queryForm = new Ext.form.FormPanel({
            layout: 'form',
            labelAlign: 'right',
            labelWidth: 80,
            border: false,
            baseCls: 'x-plain',
            autoHeight: true,
            bodyStyle: 'padding: 20px 10px 0 10px;',
            items: [{
                    xtype: 'numberfield',
                    decimalPrecision: 1,
                    fieldLabel: jx.project.tip187, //产品数量
                    name: 'fyj_product_num',
                    allowBlank: false,
                    labelStyle: 'color:#0077FF;',
                    labelSeparator: '*',
                    anchor: '80%',
                    maxLength: 22
                }
            ]
        });

        //创建对话框
        var self = this;
        var win = new Ext.Window({
            title: jx.project.tip189, //设置产品数量
            layout: 'fit',
            width: 400,
            height: 170,
            resizable: false,
            modal: true,
            closeAction: 'close',
            items: [queryForm],

            buttons: [{
                    text: jx.base.ok, //确定
                    handler: function () {
                        var form = queryForm.getForm();
                        if (!form.isValid())
                            return;
						var fyj_product_num = form.get('fyj_product_num');
                        var param = 'funid=fyj_product_bom&eventcode=createPurIn&fyj_product_num='+fyj_product_num+"&keyid="+keyid;;
                        var hc = function (data) {
							var in_where_sql = data.in_where_sql;
							//有生成采购单,打开采购单页面
							if (in_where_sql && in_where_sql != '') {
								var nodeId = 'fyj_pur_in';
								var pageParam = {
									whereSql: in_where_sql,
									whereValue: '',
									whereType: ''
								};
								Jxstar.createNode(nodeId, pageParam);
							}
                            win.close();
                        };
                        //上传附件
                        Request.postRequest(param, hc);
                    }
                }, {
                    text: jx.base.cancel, //取消
                    handler: function () {
                        win.close();
                    }
                }
            ]
        });
        win.show();
    }
}
		
	return new Jxstar.GridNode(config);
}