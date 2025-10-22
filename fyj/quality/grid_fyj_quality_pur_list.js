Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'入库单号', width:133, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_in_code',type:'string'}},
	{col:{header:'供应商名称', width:128, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_supplier_name',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_supplier_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_sales_user',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_house_name',type:'string'}},
	{col:{header:'送货单号', width:133, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_send_code',type:'string'}},
	{col:{header:'货品编码', width:151, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:139, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:151, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:152, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:50, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_unit',type:'string'}},
	{col:{header:'订单号', width:145, sortable:true}, field:{name:'fyj_quality_pur_list__fyj_order_code',type:'string'}},
	{col:{header:'报检数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_pur_list__fyj_report_num',type:'float'}},
	{col:{header:'采购明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_order_det_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_src_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_list_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_sales_userid',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_house_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_order_id',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_supplier_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_product_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_in_id',type:'string'}},
	{col:{header:'检验状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_quality_pur_list__fyj_quality_state',type:'string'}},
	{col:{header:'已质检数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_pur_list__fyj_yet_num',type:'float'}},
	{col:{header:'未质检数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_pur_list__fyj_not_num',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_quality_pur_list'
	};
	
	
	config.eventcfg = {
    //质检按钮
    addQuality: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records))
            return;
        var fyj_list_id = records[0].get('fyj_quality_pur_list__fyj_list_id');
        var fyj_not_num = records[0].get('fyj_quality_pur_list__fyj_not_num');
        this.createWindowLocat(fyj_list_id, fyj_not_num, self)
    },
    //创建下达质检数量对话框
    createWindowLocat: function (fyj_list_id, fyj_not_num, self) {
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
                                    xtype: 'numberfield',
                                    fieldLabel: '下达质检数量',
                                    name: 'fyj_report_num',
                                    anchor: '100%',
                                    value: fyj_not_num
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
            width: 300,
            height: 150,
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
                        self.exebaoLocat(fyj_list_id, form, self);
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
    exebaoLocat: function (planids, form, self) {
        var endcall = function (data) {
            var nodeId = 'fyj_pur_quality';
            var pageParam = {
                pageType: 'grid',
                whereSql: 'fyj_pur_quality.fyj_quality_id = ?',
                whereValue: data.fyj_quality_id,
                whereType: 'string',
                showType: 'form'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_quality_pur_list&eventcode=addQuality&fyj_list_id=' + planids;
        params += JxUtil.getFormValues(form, false);
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_in_id = record.get('fyj_quality_pur_list__fyj_in_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'14\',\''+fyj_in_id+'\')">'+ val +'</a>';
     return html;
};

var orderClick = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_quality_pur_list__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'1\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_quality_pur_list__fyj_in_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
    if (cols[i].field.name == 'fyj_quality_pur_list__fyj_order_code') {
	   cols[i].col.renderer = orderClick;
	}
}
		
	return new Jxstar.GridNode(config);
}